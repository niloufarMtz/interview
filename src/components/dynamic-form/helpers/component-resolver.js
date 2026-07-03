import { Field } from 'src/components/hook-form';

export function ComponentResolver(node) {
  const { element_type } = node;
  const { restriction } = element_type;

  const base = restriction?.base;
  const type = restriction?.restriction_type;

  if (!element_type || element_type.type !== 'simple_type') {
    return null;
  }

  if (type === 'enum_restriction') {
    return Field.Select;
  }

  switch (base) {
    case 'boolean':
      return Field.Checkbox; // switch

    case 'dateTime':
      return Field.DatePicker;

    case 'string':
    default:
      return Field.Text;
  }
}
