import { SwizzleData } from "../../../Components/Settings/SwizzleSetting";
import { NodeLibrary } from "../../../Nodes/Nodes";
import { NodeData } from "../../../Types/NodeData";
import { Port } from "../../../Types/PortTypeGenerator";
import { SketchSave } from "../../../Types/SketchTemplate";
import { White } from "../../math/colorUtils";
import { createPortConnection } from "./createPortConnection";
import { createSettingObjectForSettingDefinition } from "./createSettingObjectForSettingDefinition";
import { removeAllConnectionToNode } from "./removeAllConnectionToNode";

type UpgradeFunction = (sketch: SketchSave) => SketchSave;

const UPGRADES: UpgradeFunction[] = [
    (sketch) => {
        return redefineNodes(
            {
                // Array
                ArrayFirst: "Array/First",
                ArrayConcat: "Array/Concat",
                Count: "Array/Count",
                Shuffle: "Array/Shuffle",
                ArrayReplace: "Array/Replace",
                ArrayRemoveAt: "Array/RemoveAt",
                "Array Map": "Array/Map",
                ArrayLast: "Array/Last",
                ArrayInvert: "Array/Invert",
                ArrayAppend: "Array/Append",
                ArrayAgreggate: "Array/Agreggate",
                Filter: "Array/Filter",
                SelectFromArray: "Array/Select",
                Slice: "Array/Slice",
                Sum: "Array/Sum",
                RandomFromArray: "Array/Random",
                GenerateArray: "Array/Generate",
                StaticArray: "Array/Static",
                // Color Gradient
                GenerateGradient: "Color/Gradient/Dynamic",
                GradientFromArray: "Color/Gradient/FromArray",
                Gradient: "Color/Gradient/Gradient",
                SampleGradient: "Color/Gradient/Sample",
                //Color
                HSL: "Color/HSL",
                HSV: "Color/HSV",
                Palette: "Color/Palette",
                SetAlpha: "Color/SetAlpha",
                //Draw
                Clear: "Draw/Clear",
                DrawArc: "Draw/Arc",
                DrawBezier: "Draw/Bezier",
                DrawCircle: "Draw/Circle",
                DrawGradientRect: "Draw/GradientRect",
                DrawLine: "Draw/Line",
                DrawPolygon: "Draw/Polygon",
                DrawPolyline: "Draw/Polyline",
                DrawQuad: "Draw/Quad",
                DrawRect: "Draw/Rect",
                DrawRegularPolygon: "Draw/RegularPolygon",
                DrawText: "DrawText",
                DrawTriangle: "Draw/Triangle",
                FillBackground: "Draw/FillBackground",
                //Effect
                BlurEffect: "Effect/Blur",
                FlatColorEffect: "Effect/FlatColor",
                BloomEffect: "Effect/Bloom",
                //Image
                UsePatternImage: "Image/UsePatternImage",
                UseParticleImage: "Image/UseParticleImage",
                UploadImage: "Image/Upload",
                PrecomputeImage: "Image/Precompute",
                PaintImage: "Image/PaintImage",
                ImageDimension: "Image/Dimension",
                DrawImageWithTint: "Image/DrawImageWithTint",
                DrawImagePart: "Image/DrawImagePart",
                DrawImage: "Image/DrawImage",
                //Input
                Calendar: "Input/Calendar",
                Clock: "Input/Clock",
                DeltaTime: "Input/DeltaTime",
                DeviceRotation: "Input/DeviceRotation",
                Dimension: "Input/Dimension",
                Frame: "Input/Frame",
                KeyPressed: "Input/KeyPressed",
                MouseButton: "Input/MouseButton",
                MousePosition: "Input/MousePosition",
                Progress: "Input/Progress",
                RecordBezierPath: "Input/RecordBezierPath",
                RecordPath: "Input/RecordPath",
                Time: "Input/Time",
                //Logic
                And: "Logic/And",
                Compare: "Logic/Compare",
                Not: "Logic/Not",
                Or: "Logic/Or",
                Switch: "Logic/Switch",
                xOr: "Logic/xOr",
                //Math Advance Operation
                Abs: "Math/Advanced/Abs",
                Ceil: "Math/Advanced/Ceil",
                Clamp: "Math/Advanced/Clamp",
                Clamp01: "Math/Advanced/Clamp01",
                Exp: "Math/Advanced/Exp",
                Floor: "Math/Advanced/Floor",
                Log: "Math/Advanced/Log",
                MathExpression: "Math/Advanced/Expression",
                Max: "Math/Advanced/Max",
                Min: "Math/Advanced/Min",
                OneMinus: "Math/Advanced/OneMinus",
                PingPong: "Math/Advanced/PingPong",
                Pow: "Math/Advanced/Pow",
                Round: "Math/Advanced/Round",
                Sign: "Math/Advanced/Sign",
                Sqrt: "Math/Advanced/Sqrt",
                Step: "Math/Advanced/Step",
                //Math Basic Operation
                Add: "Math/Basic/Addition",
                Divide: "Math/Basic/Division",
                Subtract: "Math/Basic/Subtraction",
                Multiply: "Math/Basic/Multiplication",
                Scale: "Math/Basic/Scale",
                ScaleAdd: "Math/Basic/ScaleAdd",
                Modulo: "Math/Basic/Modulo",
                Remainder: "Math/Basic/Remainder",
                //Math Interpolation
                AnimationCurve: "Math/Interpolation/AnimationCurve",
                Easing: "Math/Interpolation/Easing",
                Envelope: "Math/Interpolation/Envelope",
                EvaluateBezier: "Math/Interpolation/EvaluateBezier",
                ExponantialImpulse: "Math/Interpolation/ExponantialImpulse",
                IntegrateVelocity: "Math/Interpolation/IntegrateVelocity",
                Lerp: "Math/Interpolation/Lerp",
                Remap: "Math/Interpolation/Remap",
                SmoothStep: "Math/Interpolation/SmoothStep",
                //Math Quaternion
                AlignRotation: "Math/Quaternion/AlignRotation",
                AxisAngle: "Math/Quaternion/AxisAngle",
                EulerAngle: "Math/Quaternion/EulerAngle",
                LookAtRotation: "Math/Quaternion/LookAtRotation",
                QuaternionInverse: "Math/Quaternion/Inverse",
                // Math Transformation
                FocalLength: "Math/Transformation/FocalLength",
                HexGrid: "Math/Transformation/HexGrid",
                //Math Trigonmetry
                Asin: "Math/Trigonometry/Asin",
                Atan: "Math/Trigonometry/Atan",
                Atan2: "Math/Trigonometry/Atan2",
                Cos: "Math/Trigonometry/Cos",
                Acos: "Math/Trigonometry/Acos",
                DegreeToRadian: "Math/Trigonometry/DegreeToRadian",
                RadianToDegree: "Math/Trigonometry/RadianToDegree",
                Sin: "Math/Trigonometry/Sin",
                //Math Vector
                Compose: "Math/Vector/Compose",
                CrossProduct: "Math/Vector/CrossProduct",
                Decompose: "Math/Vector/Decompose",
                DotProduct: "Math/Vector/DotProduct",
                Magnitude: "Math/Vector/Magnitude",
                Normalize: "Math/Vector/Normalize",
                RotateVector: "Math/Vector/Rotate",
                SquareMagnitude: "Math/Vector/SquareMagnitude",
                Swizzle: "Math/Vector/Swizzle",
                Distance: "Math/Vector/Distance",
                VectorFromAngle: "Math/Vector/VectorFromAngle",
                //Math Wave
                SawToothWave: "Math/Wave/SawToothWave",
                SineWave: "Math/Wave/SineWave",
                SquareWave: "Math/Wave/SquareWave",
                TrapezoidWave: "Math/Wave/TrapezoidWave",
                TriangleWave: "Math/Wave/TriangleWave",
                //Misc Render
                RenderWithBlending: "Misc/Render/Blending",
                RenderWithMask: "Misc/Render/Mask",
                RenderWithRotation: "Misc/Render/Rotation",
                RenderWithScale: "Misc/Render/Scale",
                RenderWithShadow: "Misc/Render/Shadow",
                RenderWithTranslation: "Misc/Render/Translation",
                // Misc Combine
                Combine: "Misc/Combine/Static",
                CombineArray: "Misc/Combine/Array",
                CombineGridLoop: "Misc/Combine/GridLoop",
                CombineLoop: "Misc/Combine/Loop",
                // Misc
                AreaComment: "Misc/AreaComment",
                Blackboard: "Misc/Blackboard",
                Cache: "Misc/Cache",
                Comment: "Misc/Comment",
                CustomImperativeFunction: "Misc/ImperativeFunction",
                Value: "Misc/Value",
                //Procedural
                Checkerboard: "Procedural/Checkerboard",
                Twirl: "Procedural/Twirl",
                WorleyNoise: "Procedural/WorleyNoise",
                // Random
                Random: "Random/Value",
                RandomInt: "Random/Int",
                RandomOnSphere: "Random/OnSphere",
                SeededRandom: "Random/Seeded",
                LoopingNoise: "Random/LoopingNoise",
                Noise: "Random/Noise",
                PoissonDisk: "Random/PoissonDisk",
                //Shader Varying
                "Shader/CameraDirection": "Shader/Varying/SampleTexture",
                "Shader/CameraPosition": "Shader/Varying/CameraPosition",
                "Shader/LocalNormal": "Shader/Varying/LocalNormal",
                "Shader/LocalPosition": "Shader/Varying/LocalPosition",
                "Shader/UV": "Shader/Varying/UV",
                "Shader/ViewDirection": "Shader/Varying/ViewDirection",
                "Shader/ViewNormal": "Shader/Varying/ViewNormal",
                "Shader/ViewPosition": "Shader/Varying/ViewPosition",
                "Shader/WorldNormal": "Shader/Varying/WorldNormal",
                "Shader/WorldPosition": "Shader/Varying/WorldPosition",
                //Shader
                "Sample Texture": "Shader/SampleTexture",
                //state
                Save: "State/Save",
                Previous: "State/Previous",
                EdgeNode: "State/Edge",
                DetectThreshold: "State/DetectThreshold",
                DetectChange: "State/DetectChange",
                Counter: "State/Counter",
                Change: "State/Change",
                ToggleSwitch: "State/ToggleSwitch",
                //Technical Struct
                ComposeStruct: "Technical/Struct/Compose",
                DecomposeStruct: "Technical/Struct/Decompose",
                // Technical Simulation
                CustomSimulation: "Technical/Simulation/Base",
                "CustomSimulation-end": "Technical/Simulation/End",
                "CustomSimulation-start": "Technical/Simulation/Start",
                // Technical Material Shader
                ShaderMaterial: "Technical/MaterialShader/Base",
                "ShaderMaterial-end": "Technical/MaterialShader/End",
                "ShaderMaterial-start": "Technical/MaterialShader/Start",
                // Technical Image Effect Shader
                RenderShader: "Technical/ImageEffectShader/Base",
                "RenderShader-end": "Technical/ImageEffectShader/End",
                "RenderShader-start": "Technical/ImageEffectShader/Start",
                // Technical Material Shader
                CustomFunction: "Technical/CustomFunction/Base",
                "CustomFunction-end": "Technical/CustomFunction/End",
                "CustomFunction-start": "Technical/CustomFunction/Start",
                //Text
                TextLength: "Text/Length",
                TextConcat: "Text/Concat",
                TextSlice: "Text/Slice",
                InterpolateText: "Text/Interpolate",
            },
            sketch
        );
    },
    (sketch) => addMissingNodePort(["Color/HSV", "Color/HSL"], sketch),
    (sketch) => redefineNodes({ ToggleFlipFlopSwitch: "State/ToggleFlipFlopSwitch" }, sketch),
    (sketch) => {
        sketch = redefineNodes({ "Image/DrawImage": "Draw/Image" }, sketch);

        Object.values(sketch.nodes).forEach((node) => {
            if (node.type === "Image/DrawImageWithTint") {
                node.dataInputs.tint = createPortConnection(Port.color("tint", White()));
                node.dataInputs.tint.ownValue = node.dataInputs.color.ownValue;
                delete node.dataInputs.color;
                node.type = "Draw/Image";
            }
            if (node.type === "Image/DrawImagePart") {
                node.type = "Draw/Image";
            }
        });
        return addMissingNodePort(["Draw/Image"], sketch);
    },
    (sketch) => {
        Object.values(sketch.nodes).forEach((node) => {
            if (node.type === "Math/Vector/VectorFromAngle") {
                node.type = node.selectedType === "vector3" ? "Math/Vector/SphericalCoordinate" : "Math/Vector/PolarCoordinate";
            }
        });
        return sketch;
    },
    (sketch) => {
        Object.values(sketch.nodes).forEach((node) => {
            if (node.type === "Random/OnSphere" && node.selectedType === "vector2") {
                node.type = "Random/OnCircle";
            }
        });
        return sketch;
    },
    (sketch) => redefineNodes({ "Procedural/Twirl": "Math/Transformation/Twirl" }, sketch),
    (sketch) => addMissingNodePort(["Array/Shuffle"], sketch),
    (sketch) => redefineNodes({ "Procedural/NoiseTexture": "Procedural/PerlinNoiseTexture" }, sketch),
    (sketch) => addMissingNodePort(["Procedural/PerlinNoiseTexture"], sketch),
    (sketch) => addMissingNodePort(["Math/Interpolation/IntegrateVelocity"], sketch),
    (sketch) => redefineNodes({ "Misc/JavascriptFunctionNode": "Misc/JavascriptFunction" }, sketch),
    (sketch) => addMissingSettings(["Start"], sketch),
    (sketch) => {
        Object.values(sketch.nodes).forEach((node) => {
            if (node.type === "Array/Agreggate") {
                node.dataInputs["starting"] = createPortConnection(Port[node.dataInputs.accumulator.type]("starting"));
            }
        });
        return sketch;
    },
    (sketch) => addMissingNodePort(["Draw/Spline"], sketch),
    (sketch) => addMissingSettings(["Render3D"], sketch),
    (sketch) => addMissingSettings(["Render3D", "Image/Precompute", "Image/Flipbook", "Technical/ImageEffectShader/Base"], sketch, (s, node, v) => s === "resolution" ? { mode: "static", width: node.settings.width, height: node.settings.height, } : v),
    (sketch) => addMissingNodePort(["Render3D"], sketch),
    (sketch) => removeNodeOfType(["Math/Interpolation/AnimationCurve"], sketch),
    (sketch) => addMissingNodePort(["Misc/Cache", "Misc/JavascriptFunction"], sketch),
    (sketch) => redefineNodes({
        "Pi": "Math/Constant/Pi",
        "Tau": "Math/Constant/Tau",
        "E": "Math/Constant/E",
        "Sqrt2": "Math/Constant/Sqrt2",
    }, sketch),
    (sketch) => redefineNodes({
        "Image/UseNoiseImage": "Image/Library/Noise",
        "Image/UsePatternImage": "Image/Library/Pattern",
        "Image/UseParticleImage": "Image/Library/Particle",
    }, sketch),
    (sketch) => redefineNodes({
        "BoxGeometry": "3D/Geometry/BoxGeometry",
        "ConeGeometry": "3D/Geometry/ConeGeometry",
        "CylinderGeometry": "3D/Geometry/CylinderGeometry",
        "DiskGeometry": "3D/Geometry/DiskGeometry",
        "DodecahedronGeometry": "3D/Geometry/DodecahedronGeometry",
        "IcosahedronGeometry": "3D/Geometry/IcosahedronGeometry",
        "ParametricGeometry": "3D/Geometry/ParametricGeometry",
        "PlaneGeometry": "3D/Geometry/PlaneGeometry",
        "QuadGeometry": "3D/Geometry/QuadGeometry",
        "Shape Geometry": "3D/Geometry/ShapeGeometry",
        "SphereGeometry": "3D/Geometry/SphereGeometry",
        "TorusGeometry": "3D/Geometry/TorusGeometry",
        "OrthographicCamera": "3D/Camera/OrthographicCamera",
        "PerspectiveCamera": "3D/Camera/PerspectiveCamera",
        "AmbientLight": "3D/Light/AmbientLight",
        "DirectionalLight": "3D/Light/DirectionalLight",
        "PointLight": "3D/Light/PointLight",
        "DepthMaterial": "3D/Material/DepthMaterial",
        "FlatMaterial": "3D/Material/FlatMaterial",
        "FlatTextureMaterial": "3D/Material/FlatTextureMaterial",
        "LambertMaterial": "3D/Material/LambertMaterial",
        "MatcapMaterial": "3D/Material/MatcapMaterial",
        "NormalMaterial": "3D/Material/NormalMaterial",
        "PhongMaterial": "3D/Material/PhongMaterial",
        "StandardTextureMaterial": "3D/Material/StandardTextureMaterial",
        "StandardMaterial": "3D/Material/StandardMaterial",
        "Render3DLine": "3D/Model/Line",
        "RenderModel": "3D/Model/Mesh",
        "UploadModel": "3D/Model/Upload",
        "Render3D": "3D/Render",
        "Billboard": "3D/Billboard",
        "Transform3D": "3D/Transform",
    }, sketch),
    (sketch) => addMissingNodePort([
        "3D/Geometry/BoxGeometry",
        "3D/Geometry/ConeGeometry",
        "3D/Geometry/CylinderGeometry",
        "3D/Geometry/DiskGeometry",
        "3D/Geometry/DodecahedronGeometry",
        "3D/Geometry/IcosahedronGeometry",
        "3D/Geometry/ParametricGeometry",
        "3D/Geometry/PlaneGeometry",
        "3D/Geometry/QuadGeometry",
        "3D/Geometry/ShapeGeometry",
        "3D/Geometry/SphereGeometry",
        "3D/Geometry/TorusGeometry",
        "3D/Camera/OrthographicCamera",
        "3D/Camera/PerspectiveCamera",
        "3D/Light/AmbientLight",
        "3D/Light/DirectionalLight",
        "3D/Light/PointLight",
        "3D/Material/DepthMaterial",
        "3D/Material/FlatMaterial",
        "3D/Material/FlatTextureMaterial",
        "3D/Material/LambertMaterial",
        "3D/Material/MatcapMaterial",
        "3D/Material/NormalMaterial",
        "3D/Material/PhongMaterial",
        "3D/Material/StandardTextureMaterial",
        "3D/Material/StandardMaterial",
        "3D/Model/Line",
        "3D/Model/Mesh",
        "3D/Model/Upload",
        "3D/Transform",
    ], sketch),
    (sketch) => {
        Object.values(sketch.nodes).forEach((node) => {
            Object.values(node.dataInputs).forEach(port => {
                if (port.type === "material") {
                    port.ownValue = {
                        color: port.ownValue.props[0]
                    }
                }
            })
        });
        return sketch;
    },
    (sketch) => addMissingSettings(["3D/Model/Mesh", "3D/Render"], sketch),
    (sketch) => redefineNodes({
        "Procedural/NoiseTexture": "Image/Generate/NoiseTexture",
        "Procedural/PerlinNoiseTexture": "Image/Generate/PerlinTexture"
    }, sketch),
    (sketch) => redefineNodes({
        "Math/SDF/Circle": "Math/SDF/Shape",
    }, sketch),
    (sketch) => redefineNodes({
        "Math/SDF/SmoothMinimum": "Math/SDF/SmoothUnion",
    }, sketch),
    (sketch) => redefineNodes({
        "Math/SDF/SmoothMinimum": "Math/SDF/SmoothUnion",
    }, sketch),
    (sketch) => {
        Object.entries(sketch.nodes).forEach(([id, node]) => {
            if (node.type === "Math/Vector/Swizzle") {
                const n: SwizzleData = {
                    output: node.selectedType || "vector2",
                    components: node.settings.swizzle.split("")
                }
                node.settings.swizzle = n;
            }
        })

        return sketch
    },
    s => addMissingNodePort(["3D/Geometry/BoxGeometry"], s)
];

export const SAVE_VERSION = UPGRADES.length;

export function upgradeSaveData(sketch: SketchSave) {
    const templateVersion = sketch.version || 0;
    if (templateVersion === SAVE_VERSION) {
        return sketch;
    }
    if (templateVersion > SAVE_VERSION) {
        throw new Error("Sketch is incompatible with this version of node painter. Please upgrade node Painter");
    }
    for (let i = templateVersion; i < UPGRADES.length; i++) {
        sketch = UPGRADES[i](sketch);
    }
    return sketch;
}

function redefineNodes(newIds: { [key: string]: string }, sketch: SketchSave): SketchSave {
    Object.values(sketch.nodes).forEach((node) => {
        if (newIds[node.type]) {
            node.type = newIds[node.type];
        }
    });
    return sketch;
}

function removeNodeOfType(newIds: string[], sketch: SketchSave): SketchSave {
    const nodeToDelete: string[] = []
    Object.values(sketch.nodes).forEach((node) => {
        if (newIds.includes(node.type)) {
            nodeToDelete.push(node.id);
        }
    });
    nodeToDelete.forEach(n => {
        removeAllConnectionToNode(sketch.nodes, n)
        delete sketch.nodes[n];
    })

    return sketch;
}

function addMissingNodePort(list: string[], sketch: SketchSave): SketchSave {
    Object.values(sketch.nodes).forEach((node) => {
        if (list.includes(node.type)) {
            const def = NodeLibrary[node.type];
            if (!def) {
                return;
            }
            console.log(node.type)
            def.dataInputs.forEach((port) => {
                if (!node.dataInputs[port.id]) {
                    node.dataInputs[port.id] = createPortConnection(port);
                }
            });
        }
    });
    return sketch;
}
function addMissingSettings(list: string[], sketch: SketchSave, getNewValue?: (s: string, node: NodeData, v: any) => any): SketchSave {
    Object.values(sketch.nodes).forEach((node) => {
        const def = NodeLibrary[node.type];

        if (!def || !(list.includes(node.type) || list.includes(def.executeAs || ""))) {
            return;
        }
        const values = createSettingObjectForSettingDefinition(def.settings);

        if (values !== undefined) {
            def.settings.forEach((setting) => {
                if (!node.settings[setting.id]) {
                    node.settings[setting.id] = getNewValue ? getNewValue(setting.id, node, values[setting.id]) : values[setting.id]
                }
            });
        }

    });
    return sketch;
}
