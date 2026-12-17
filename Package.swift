// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "ityopya-fayda-identification-number-with-swift",
    platforms: [.macOS(.v10_15), .iOS(.v13), .tvOS(.v13), .watchOS(.v6)],
    products: [
        .library(name: "PublicProjectsItyopyaFaydaIdentificationNumber", targets: ["PublicProjectsItyopyaFaydaIdentificationNumber"]),
    ],
    targets: [
        .target(name: "PublicProjectsItyopyaFaydaIdentificationNumber", path: "implementations/swift/Sources/PublicProjectsItyopyaFaydaIdentificationNumber"),
        .testTarget(name: "PublicProjectsItyopyaFaydaIdentificationNumberTests", dependencies: ["PublicProjectsItyopyaFaydaIdentificationNumber"], path: "implementations/swift/Tests/PublicProjectsItyopyaFaydaIdentificationNumberTests"),
    ]
)
