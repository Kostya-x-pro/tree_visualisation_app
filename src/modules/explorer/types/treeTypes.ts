interface FileNode {
  type: 'file';
}

export interface FolderNode {
  type: 'folder';
  children: Record<string, FileSystemNode>;
}

export type FileSystemNode = FileNode | FolderNode;

export interface FileTreeResponse {
  root: Record<string, FileSystemNode>;
}

export interface ExplorerTreeNode {
  key: string;
  title: string;
  isLeaf?: boolean;
  children?: ExplorerTreeNode[];
  pathSegments: string[];
  nodeType: FileSystemNode['type'];
}
