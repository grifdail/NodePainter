import { Generate4PointGradientImage } from "./Generate4PointGradientImage";
import { Generate9PointGradientImage } from "./Generate9PointsGradientNode";
import { GenerateConicGradientImage } from "./GenerateConicGradientTexture";
import { GenerateLinearGradientImage } from "./GenerateLinearGradientImage";
import { GenerateRadialGradientImage } from "./GenerateRadialGradientTexture";
import { NoiseTextureNode } from "./NoiseTextureNode";
import { PerlinNoiseTextureNode } from "./PerlinNoiseTextureNode";


export const GenerateImageNodes = [
    Generate4PointGradientImage,
    Generate9PointGradientImage,
    GenerateConicGradientImage,
    GenerateLinearGradientImage,
    GenerateRadialGradientImage,
    NoiseTextureNode,
    PerlinNoiseTextureNode,
]