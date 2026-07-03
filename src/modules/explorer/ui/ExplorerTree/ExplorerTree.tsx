import {
  DownOutlined,
  FileOutlined,
  FolderFilled,
  FolderOpenFilled,
  RightOutlined,
} from '@ant-design/icons';
import { Tag, Tree } from 'antd';
import type { MouseEvent } from 'react';
import type { ExplorerTreeNode } from '../../types/treeTypes';
import styles from './ExplorerTree.module.css';

interface Props {
  expandedKeys: string[];
  selectedKeys: string[];
  treeData: ExplorerTreeNode[];
  onExpand: (expandedKeys: string[]) => void;
  onOpenFolder: (pathSegments: string[]) => void;
}

export const ExplorerTree = ({
  expandedKeys,
  selectedKeys,
  treeData,
  onExpand,
  onOpenFolder,
}: Props) => {
  const getNextExpandedKeys = (nodeKey: string) => {
    if (expandedKeys.includes(nodeKey)) {
      return expandedKeys.filter((key) => key !== nodeKey);
    }

    return [...expandedKeys, nodeKey];
  };

  const handleToggleClick =
    (node: ExplorerTreeNode) => (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      onExpand(getNextExpandedKeys(node.key));
    };

  const handleNodeClick =
    (pathSegments: string[]) => (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      onOpenFolder(pathSegments);
    };

  const renderNodeIcon = (node: ExplorerTreeNode, isExpanded: boolean) => {
    if (node.nodeType === 'file') {
      return (
        <FileOutlined className={`${styles.nodeIcon} ${styles.fileIcon}`} />
      );
    }

    if (isExpanded) {
      return (
        <FolderOpenFilled
          className={`${styles.nodeIcon} ${styles.folderIcon}`}
        />
      );
    }

    return (
      <FolderFilled className={`${styles.nodeIcon} ${styles.folderIcon}`} />
    );
  };

  const renderToggle = (node: ExplorerTreeNode, isExpanded: boolean) => {
    if (node.nodeType === 'file') {
      return <span className={styles.togglePlaceholder} />;
    }

    return (
      <button
        type="button"
        className={styles.toggleButton}
        onClick={handleToggleClick(node)}
        aria-label={isExpanded ? 'Collapse folder' : 'Expand folder'}
      >
        {isExpanded ? (
          <DownOutlined className={styles.toggleIcon} />
        ) : (
          <RightOutlined className={styles.toggleIcon} />
        )}
      </button>
    );
  };

  const renderTitle = (node: ExplorerTreeNode) => {
    const isFolder = node.nodeType === 'folder';
    const isExpanded = expandedKeys.includes(node.key);
    const isSelected = selectedKeys.includes(node.key);

    const labelClassName = [
      styles.nodeLabel,
      isFolder ? styles.nodeButton : '',
      isSelected ? styles.nodeLabelSelected : '',
    ]
      .filter(Boolean)
      .join(' ');

    const content = (
      <>
        {renderNodeIcon(node, isExpanded)}
        <span className={styles.nodeTitle}>{node.title}</span>
        <Tag
          variant="filled"
          className={`${styles.nodeTag} ${
            isFolder ? styles.folderTag : styles.fileTag
          }`}
        >
          {node.nodeType}
        </Tag>
      </>
    );

    return (
      <div className={styles.nodeRow}>
        {renderToggle(node, isExpanded)}

        {isFolder ? (
          <button
            type="button"
            className={labelClassName}
            onClick={handleNodeClick(node.pathSegments)}
          >
            {content}
          </button>
        ) : (
          <div className={labelClassName}>{content}</div>
        )}
      </div>
    );
  };

  return (
    <Tree
      blockNode
      selectable={false}
      showIcon={false}
      switcherIcon={<span className={styles.switcherSpacer} />}
      expandedKeys={expandedKeys}
      treeData={treeData}
      titleRender={renderTitle}
      className={styles.tree}
    />
  );
};
