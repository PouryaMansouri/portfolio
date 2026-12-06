// Turn a folder of PNG frames (f_0000.png, f_0001.png, ...) into an H.264 MP4
// using AVFoundation, which ships with macOS. No ffmpeg needed.
//
//   swiftc -O tools/encode-mp4.swift -o /tmp/encode-mp4
//   /tmp/encode-mp4 <framesDir> <out.mp4> [fps]

import AVFoundation
import CoreGraphics
import Foundation
import ImageIO

let args = CommandLine.arguments
guard args.count >= 3 else {
    FileHandle.standardError.write("usage: encode-mp4 <framesDir> <out.mp4> [fps]\n".data(using: .utf8)!)
    exit(2)
}
let dir = URL(fileURLWithPath: args[1])
let out = URL(fileURLWithPath: args[2])
let fps = args.count > 3 ? (Int32(args[3]) ?? 30) : 30

func loadImage(_ url: URL) -> CGImage? {
    guard let src = CGImageSourceCreateWithURL(url as CFURL, nil) else { return nil }
    return CGImageSourceCreateImageAtIndex(src, 0, nil)
}

let files = ((try? FileManager.default.contentsOfDirectory(at: dir, includingPropertiesForKeys: nil)) ?? [])
    .filter { $0.pathExtension == "png" }
    .sorted { $0.lastPathComponent < $1.lastPathComponent }
guard let first = files.first, let firstImage = loadImage(first) else {
    FileHandle.standardError.write("no PNG frames in \(dir.path)\n".data(using: .utf8)!)
    exit(1)
}
let width = firstImage.width, height = firstImage.height

try? FileManager.default.removeItem(at: out)
let writer = try AVAssetWriter(outputURL: out, fileType: .mp4)
let settings: [String: Any] = [
    AVVideoCodecKey: AVVideoCodecType.h264,
    AVVideoWidthKey: width,
    AVVideoHeightKey: height,
    AVVideoColorPropertiesKey: [
        AVVideoColorPrimariesKey: AVVideoColorPrimaries_ITU_R_709_2,
        AVVideoTransferFunctionKey: AVVideoTransferFunction_ITU_R_709_2,
        AVVideoYCbCrMatrixKey: AVVideoYCbCrMatrix_ITU_R_709_2
    ],
    AVVideoCompressionPropertiesKey: [
        AVVideoAverageBitRateKey: 9_000_000,
        AVVideoProfileLevelKey: AVVideoProfileLevelH264HighAutoLevel,
        AVVideoMaxKeyFrameIntervalKey: 60,
        AVVideoExpectedSourceFrameRateKey: fps
    ]
]
let input = AVAssetWriterInput(mediaType: .video, outputSettings: settings)
input.expectsMediaDataInRealTime = false
let adaptor = AVAssetWriterInputPixelBufferAdaptor(assetWriterInput: input, sourcePixelBufferAttributes: [
    kCVPixelBufferPixelFormatTypeKey as String: kCVPixelFormatType_32BGRA,
    kCVPixelBufferWidthKey as String: width,
    kCVPixelBufferHeightKey as String: height
])
writer.add(input)
guard writer.startWriting() else {
    FileHandle.standardError.write("could not start writing: \(String(describing: writer.error))\n".data(using: .utf8)!)
    exit(1)
}
writer.startSession(atSourceTime: .zero)

let colorSpace = CGColorSpace(name: CGColorSpace.sRGB)!
for (index, file) in files.enumerated() {
    autoreleasepool {
        guard let image = loadImage(file), let pool = adaptor.pixelBufferPool else {
            FileHandle.standardError.write("bad frame: \(file.lastPathComponent)\n".data(using: .utf8)!)
            exit(1)
        }
        var made: CVPixelBuffer?
        CVPixelBufferPoolCreatePixelBuffer(nil, pool, &made)
        guard let buffer = made else { exit(1) }
        CVPixelBufferLockBaseAddress(buffer, [])
        let context = CGContext(
            data: CVPixelBufferGetBaseAddress(buffer), width: width, height: height, bitsPerComponent: 8,
            bytesPerRow: CVPixelBufferGetBytesPerRow(buffer), space: colorSpace,
            bitmapInfo: CGImageAlphaInfo.noneSkipFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue)!
        context.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height))
        CVPixelBufferUnlockBaseAddress(buffer, [])
        while !input.isReadyForMoreMediaData { Thread.sleep(forTimeInterval: 0.004) }
        // frame n is shown at exactly n / fps seconds
        adaptor.append(buffer, withPresentationTime: CMTime(value: CMTimeValue(index), timescale: fps))
    }
}
input.markAsFinished()
writer.endSession(atSourceTime: CMTime(value: CMTimeValue(files.count), timescale: fps))
let done = DispatchSemaphore(value: 0)
writer.finishWriting { done.signal() }
done.wait()
guard writer.status == .completed else {
    FileHandle.standardError.write("encode failed: \(String(describing: writer.error))\n".data(using: .utf8)!)
    exit(1)
}

// report what was actually written
let asset = AVURLAsset(url: out)
if let track = asset.tracks(withMediaType: .video).first {
    var codec = "?"
    if let desc = track.formatDescriptions.first {
        let sub = CMFormatDescriptionGetMediaSubType(desc as! CMFormatDescription)
        codec = String(format: "%c%c%c%c", (sub >> 24) & 255, (sub >> 16) & 255, (sub >> 8) & 255, sub & 255)
    }
    let size = track.naturalSize
    let bytes = (try? FileManager.default.attributesOfItem(atPath: out.path)[.size] as? Int) ?? 0
    print(String(format: "%@: %dx%d, codec %@, %.2f fps, %.2f s, %d frames in, %.2f MB",
                 out.lastPathComponent, Int(size.width), Int(size.height), codec,
                 track.nominalFrameRate, CMTimeGetSeconds(asset.duration), files.count, Double(bytes) / 1_048_576))
}
