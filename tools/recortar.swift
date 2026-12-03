// Recorta o fundo de uma imagem (Vision do macOS), apara a borda clara
// e salva um PNG transparente cortado na área da pessoa.
// Uso:
//   SDK=/Library/Developer/CommandLineTools/SDKs/MacOSX15.2.sdk
//   SDKROOT=$SDK swift -sdk $SDK tools/recortar.swift entrada.png saida.png
import Foundation
import Vision
import CoreImage

let a = CommandLine.arguments
guard a.count >= 3, let input = CIImage(contentsOf: URL(fileURLWithPath: a[1])) else {
  fatalError("uso: recortar.swift entrada saida.png")
}
let req = VNGenerateForegroundInstanceMaskRequest()
let h = VNImageRequestHandler(ciImage: input)
try h.perform([req])
guard let r = req.results?.first else { fatalError("nenhuma pessoa encontrada") }
let cut = CIImage(cvPixelBuffer: try r.generateMaskedImage(ofInstances: r.allInstances, from: h, croppedToInstancesExtent: true))
let ext = cut.extent

// apara a borda proporcional ao tamanho (tira o halo claro do fundo antigo)
let erode = max(2.5, Double(ext.height) / 420.0)
let alpha = cut.applyingFilter("CIColorMatrix", parameters: [
  "inputRVector": CIVector(x: 0, y: 0, z: 0, w: 1), "inputGVector": CIVector(x: 0, y: 0, z: 0, w: 1),
  "inputBVector": CIVector(x: 0, y: 0, z: 0, w: 1), "inputAVector": CIVector(x: 0, y: 0, z: 0, w: 0),
  "inputBiasVector": CIVector(x: 0, y: 0, z: 0, w: 1)])
let mask = alpha.applyingFilter("CIMorphologyMinimum", parameters: ["inputRadius": erode])
  .applyingFilter("CIGaussianBlur", parameters: ["inputRadius": 0.8]).cropped(to: ext)
let out = cut.applyingFilter("CIBlendWithMask", parameters: ["inputBackgroundImage": CIImage.empty(), "inputMaskImage": mask])
  .cropped(to: ext)
  .transformed(by: CGAffineTransform(translationX: -ext.minX, y: -ext.minY))
try CIContext().writePNGRepresentation(of: out, to: URL(fileURLWithPath: a[2]), format: .RGBA8, colorSpace: CGColorSpaceCreateDeviceRGB())
print("ok", Int(out.extent.width), "x", Int(out.extent.height))
