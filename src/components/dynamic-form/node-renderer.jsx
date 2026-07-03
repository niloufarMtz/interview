import { Fragment } from 'react';

import { Grid } from '@mui/material';

import FieldRenderer from './field-renderer';

export default function NodeRenderer({ node, path = [] }) {
  const currentPath = [...path, node.name];

  const { type, children, selected_child_index } = node.element_type;

  if (type === 'simple_type') {
    return (
      <Grid item xs={12} md={6}>
        <FieldRenderer node={node} path={currentPath} />
      </Grid>
    );
  }

  if (type === 'choice') {
    const selectedChildren = children[selected_child_index] ?? [];

    return selectedChildren.map((child) => (
      <NodeRenderer key={child.element_type.uid} node={child} path={currentPath} />
    ));
  }

  if (type === 'element_sequence') {
    return children.map((group, groupIndex) => (
      <Fragment key={groupIndex}>
        {group.map((child) => (
          <NodeRenderer key={child.element_type.uid} node={child} path={currentPath} />
        ))}
      </Fragment>
    ));
  }

  return null;
}
