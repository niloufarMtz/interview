import { MenuItem } from '@mui/material';

import { ComponentResolver } from './helpers';

export default function FieldRenderer({ node, path }) {
  const Component = ComponentResolver(node);

  const { restriction } = node.element_type;

  const isEnum = restriction?.restriction_type === 'enum_restriction';

  if (!Component) return null;

  return (
    <Component
      name={path.join('.')}
      label={node.verbose_name}
      helperText={node.description}
      required={node.min > 0}
    >
      {isEnum &&
        restriction.children.map((child) => (
          <MenuItem key={child} value={child}>
            {child}
          </MenuItem>
        ))}
    </Component>
  );
}
