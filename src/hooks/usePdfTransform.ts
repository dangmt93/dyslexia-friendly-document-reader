import { useState } from "react";

export function usePdfTransform() {
    const [isTransforming, setIsTransforming] = useState(false);
    const [isTransformed, setIsTransformed] = useState(false);
    const [documentId, setDocumentId] = useState<string | null>(null);

    return {
        isTransforming,
        setIsTransforming,
        isTransformed,
        setIsTransformed,
        documentId,
        setDocumentId,
    };
}
