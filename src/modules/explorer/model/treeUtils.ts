import type {
  ExplorerTreeNode,
  FileSystemNode,
  FileTreeResponse,
  FolderNode,
} from '../types/treeTypes';

type ExplorerEntry = {
  key: string;
  name: string;
  node: FileSystemNode;
  pathSegments: string[];
};

const FOLDER_PREFIX = '/folder';
const ROOT_KEY = 'root';

// Нормализует корень ответа API в узел-папку.
const getRootFolder = (data: FileTreeResponse): FolderNode => ({
  type: 'folder',
  children: data.root,
});

// Ищет любой узел дерева по пути.
const getNodeByPath = (
  data: FileTreeResponse,
  segments: string[],
): FileSystemNode | null => {
  let current: FileSystemNode = getRootFolder(data);

  for (const segment of segments) {
    if (current.type !== 'folder') return null;

    const nextNode: FileSystemNode | undefined = current.children[segment];

    if (!nextNode) return null;

    current = nextNode;
  }

  return current;
};

// Сортирует содержимое: сначала папки, затем файлы.
const getSortedEntries = (
  folder: FolderNode,
  parentSegments: string[] = [],
): ExplorerEntry[] => {
  return Object.entries(folder.children)
    .map(([name, node]) => {
      const pathSegments = [...parentSegments, name];

      return {
        key: buildNodeKey(pathSegments),
        name,
        node,
        pathSegments,
      };
    })
    .sort((left, right) => {
      if (left.node.type !== right.node.type) {
        return left.node.type === 'folder' ? -1 : 1;
      }

      return left.name.localeCompare(right.name);
    });
};

const mapEntryToTreeNode = (entry: ExplorerEntry): ExplorerTreeNode => {
  if (entry.node.type === 'file') {
    return {
      key: entry.key,
      title: entry.name,
      isLeaf: true,
      pathSegments: entry.pathSegments,
      nodeType: 'file',
    };
  }

  return {
    key: entry.key,
    title: entry.name,
    pathSegments: entry.pathSegments,
    nodeType: 'folder',
    children: getSortedEntries(entry.node, entry.pathSegments).map(
      mapEntryToTreeNode,
    ),
  };
};

// Разбирает pathname в массив сегментов.
export const getSegmentsFromPath = (pathname: string): string[] => {
  if (!pathname.startsWith(FOLDER_PREFIX)) return [];

  return pathname
    .slice(FOLDER_PREFIX.length)
    .split('/')
    .filter(Boolean)
    .map(decodeURIComponent);
};

// Собирает URL папки из сегментов пути.
export const buildFolderUrl = (segments: string[]): string => {
  if (segments.length === 0) return '/';

  return `${FOLDER_PREFIX}/${segments.map(encodeURIComponent).join('/')}`;
};

// Генерирует стабильный ключ узла для Ant Tree.
export const buildNodeKey = (segments: string[]): string => {
  if (segments.length === 0) return ROOT_KEY;

  return `/${segments.map(encodeURIComponent).join('/')}`;
};

// Возвращает папку по пути, отсекая файлы.
export const getFolderByPath = (
  data: FileTreeResponse,
  segments: string[],
): FolderNode | null => {
  const node = getNodeByPath(data, segments);

  if (!node || node.type !== 'folder') return null;

  return node;
};

// Преобразует файловое дерево в формат Ant Tree.
export const buildTreeData = (data: FileTreeResponse): ExplorerTreeNode[] => {
  const rootFolder = getRootFolder(data);

  return [
    {
      key: ROOT_KEY,
      title: 'root',
      pathSegments: [],
      nodeType: 'folder',
      children: getSortedEntries(rootFolder).map(mapEntryToTreeNode),
    },
  ];
};

// Вычисляет ключи узлов, которые должны быть раскрыты по URL.
export const getExpandedKeysForPath = (segments: string[]): string[] => {
  return [
    ROOT_KEY,
    ...segments.map((_, index) => buildNodeKey(segments.slice(0, index + 1))),
  ];
};
