import { useEffect, useState } from 'react';
import type { FileTreeResponse } from '../types/treeTypes';

interface UseFileTreeResult {
  data: FileTreeResponse | null;
  isLoading: boolean;
  error: string | null;
}

export const useFileTree = (): UseFileTreeResult => {
  const [data, setData] = useState<FileTreeResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadTree = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch('/data/library.json', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to load data: ${response.status}`);
        }

        const json = (await response.json()) as FileTreeResponse;
        setData(json);
      } catch (unknownError) {
        if (controller.signal.aborted) return;

        setError(
          unknownError instanceof Error
            ? unknownError.message
            : 'Unknown error while loading tree',
        );
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    loadTree();

    return () => controller.abort();
  }, []);

  return { data, isLoading, error };
};
