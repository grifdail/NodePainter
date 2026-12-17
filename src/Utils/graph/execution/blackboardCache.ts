import { CacheIdData } from "../../../Types/CacheIdData";
import { NodeData } from "../../../Types/NodeData";

import { ExecutionContext } from "./createExecutionContext";


//Usefull for storing stuff that are never gonna need to be duplicated or modified, such as settings
export function readFromCacheStatic<T>(context: ExecutionContext, nodeData: NodeData, name: string, get: () => T, overrideVersion?: string): T {
    const cacheKey = `cache-static-${nodeData.id}-${name}`;
    let value = context.blackboard[cacheKey] as T | undefined;
    if (value === undefined) {
        value = get();
        context.blackboard[cacheKey] = value;
    }
    return value;
}


export function readFromCacheWithVersion<T>(context: ExecutionContext, nodeData: NodeData, get: (previous: T | undefined) => T | undefined, overrideVersion?: string, storageId: string = ""): T {
    const rawReset = "reset" in nodeData.dataInputs ? context.getInputValueBoolean(nodeData, "reset") : false;
    let version = "version" in nodeData.dataInputs ? context.getInputValueString(nodeData, "version") : "";
    version = overrideVersion || version

    const cacheId = readCacheId(context, nodeData);
    const cacheKey = `cache-${nodeData.id}-${cacheId}-${storageId}`;
    const cacheKeyVersion = `cache-version-${nodeData.id}-${cacheId}-${storageId}`;

    const storedVersion = context.blackboard[cacheKeyVersion];
    const reset = rawReset || storedVersion !== version;
    let value = context.blackboard[cacheKey] as T | undefined;
    if (reset || value === undefined) {
        //If raw reseting, we pass undefined so that the value get initialized
        if (value && typeof value === "object" && "dispose" in value && typeof value.dispose === "function") {
            value.dispose();
        }
        value = get(rawReset ? undefined : value);
        context.blackboard[cacheKey] = value;
        if (value !== undefined) {
            context.blackboard[cacheKeyVersion] = version;
        }
    }
    return value as T;
}


function readCacheId(context: ExecutionContext, nodeData: NodeData): string {
    const raw = context.getInputValue<CacheIdData>(nodeData, "cache-id", "cache-id");
    if (raw === "AUTO") {
        return context.getIterationId()
    } else {
        return raw.toString();
    }
}

