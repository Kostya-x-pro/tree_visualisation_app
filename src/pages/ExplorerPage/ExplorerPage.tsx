import { ArrowLeftOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Flex, Space, Spin } from 'antd';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ExplorerBreadcrumbs,
  ExplorerTree,
  buildFolderUrl,
  buildNodeKey,
  buildTreeData,
  getExpandedKeysForPath,
  getFolderByPath,
  getSegmentsFromPath,
  useFileTree,
} from '../../modules/explorer';
import styles from './ExplorerPage.module.css';

export const ExplorerPage = () => {
  const { data, isLoading, error } = useFileTree();
  const location = useLocation();
  const navigate = useNavigate();

  const segments = getSegmentsFromPath(location.pathname);
  const currentFolder = data ? getFolderByPath(data, segments) : null;
  const treeData = data ? buildTreeData(data) : [];
  const defaultExpandedKeys = getExpandedKeysForPath(segments);

  const [expandedKeysByPath, setExpandedKeysByPath] = useState<
    Record<string, string[]>
  >({});

  const expandedKeys =
    expandedKeysByPath[location.pathname] ?? defaultExpandedKeys;

  const handleExpand = (nextExpandedKeys: string[]) => {
    setExpandedKeysByPath((previousState) => ({
      ...previousState,
      [location.pathname]: nextExpandedKeys,
    }));
  };

  if (isLoading) {
    return (
      <div className={`${styles.pageShell} ${styles.centered}`}>
        <Spin size="large" />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.pageShell}>
        <Card
          className={styles.card}
          variant="borderless"
          styles={{ body: { padding: 28 } }}
        >
          <Alert
            type="error"
            title="Failed to load file tree"
            description={error}
            showIcon
          />
        </Card>
      </div>
    );
  }

  if (!data || !currentFolder) {
    return (
      <div className={styles.pageShell}>
        <Card
          className={styles.card}
          variant="borderless"
          styles={{ body: { padding: 28 } }}
        >
          <Alert
            type="warning"
            title="Folder not found"
            description="The current URL does not match any folder in the tree."
            action={
              <Button type="primary" onClick={() => navigate('/')}>
                Go to root
              </Button>
            }
            showIcon
          />
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.pageShell}>
      <Card
        className={styles.card}
        variant="borderless"
        styles={{ body: { padding: 28 } }}
      >
        <Space orientation="vertical" size="large" style={{ display: 'flex' }}>
          <Flex justify="space-between" align="center" gap={16}>
            <Flex vertical gap={6}>
              <h1 className={styles.title}>Marvel Explorer</h1>
              <p className={styles.subtitle}>
                Tree view is the main UI, while the URL keeps the current folder
                sharable.
              </p>
            </Flex>

            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate(buildFolderUrl(segments.slice(0, -1)))}
              disabled={segments.length === 0}
              className={styles.upButton}
            >
              Up
            </Button>
          </Flex>

          <ExplorerBreadcrumbs segments={segments} />

          <Flex align="center" gap={10} wrap className={styles.folderSummary}>
            <span className={styles.folderSummaryLabel}>Current folder</span>
            <span className={styles.folderSummaryValue}>
              {segments.length === 0 ? 'root' : segments.join(' / ')}
            </span>
            <span className={styles.folderSummaryMeta}>
              {Object.keys(currentFolder.children).length} items
            </span>
          </Flex>

          <ExplorerTree
            treeData={treeData}
            expandedKeys={expandedKeys}
            selectedKeys={[buildNodeKey(segments)]}
            onExpand={handleExpand}
            onOpenFolder={(pathSegments) =>
              navigate(buildFolderUrl(pathSegments))
            }
          />
        </Space>
      </Card>
    </div>
  );
};
