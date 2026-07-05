import { Breadcrumb } from 'antd';
import { Link } from 'react-router-dom';
import { buildFolderUrl } from '../../model/treeUtils';
import styles from './ExplorerBreadcrumbs.module.css';

interface Props {
  segments: string[];
}

export const ExplorerBreadcrumbs = ({ segments }: Props) => {
  const items = [
    {
      title: (
        <Link
          to="/"
          style={{ color: '#e2e8f0' }}
        >
          root
        </Link>
      ),
    },
    ...segments.map((segment, index) => {
      const isLast = index === segments.length - 1;

      if (isLast) {
        return {
          title: (
            <span className={styles.current}>
              {segment}
            </span>
          ),
        };
      }

      return {
        title: (
          <Link
            to={buildFolderUrl(segments.slice(0, index + 1))}
            style={{ color: '#e2e8f0'}}
          >
            {segment}
          </Link>
        ),
      };
    }),
  ];

  return (
    <Breadcrumb
      items={items}
      separator={<span className={styles.separator}>/</span>}
    />
  );
};