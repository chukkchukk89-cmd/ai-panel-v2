const CHUNK_SIZE = 2000; // Approximately 500 tokens

export const chunkText = (text: string): string[] => {
    const chunks: string[] = [];
    let i = 0;
    while (i < text.length) {
        let end = i + CHUNK_SIZE;
        if (end < text.length) {
            // Try to find a natural break (sentence end, paragraph end)
            let breakPoint = text.lastIndexOf('.', end);
            if (breakPoint === -1 || breakPoint <= i) {
                breakPoint = text.lastIndexOf(' ', end);
            }
            if (breakPoint === -1 || breakPoint <= i) {
                breakPoint = end; // Fallback to hard cut
            }
            end = breakPoint;
        }
        chunks.push(text.substring(i, end).trim());
        i = end;
    }
    return chunks;
};

export const readAndChunkFile = (file: File): Promise<string[]> => {
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

    if (file.size > MAX_FILE_SIZE) {
        return Promise.reject(new Error('File size exceeds the 10MB limit'));
    }

    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                const chunks = chunkText(reader.result);
                resolve(chunks);
            } else {
                reject(new Error('Failed to read file as text'));
            }
        };
        reader.onerror = () => {
            reject(new Error('Error reading file'));
        };
        reader.readAsText(file);
    });
};
