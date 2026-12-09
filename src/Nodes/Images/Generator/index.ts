import { Generate4PointGradientImage } from "./Generate4PointGradientImage";
import { Generate9PointGradientImage } from "./Generate9PointsGradientNode";
import { GenerateLinearGradientImage } from "./GenerateLinearGradientImage";
import { NoiseTextureNode } from "./NoiseTextureNode";
import { PerlinNoiseTextureNode } from "./PerlinNoiseTextureNode";


export const GenerateImageNodes = [
    Generate4PointGradientImage,
    Generate9PointGradientImage,
    GenerateLinearGradientImage,
    NoiseTextureNode,
    PerlinNoiseTextureNode,
]