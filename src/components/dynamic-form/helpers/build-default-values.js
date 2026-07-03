import { traverseTree } from './traverse-tree';
import { setNestedValue } from './set-nested-value';

function getDefaultValue(elementType, node) {
  const { restriction, value } = elementType;

  if (value !== undefined && value !== '') {
    return value;
  }

  switch (node.name) {
    case 'BICFI':
      return 'DEUTDEFF';

    case 'LEI':
      return '5493001KJTIIGC8Y1R12';

    case 'BizSvc':
      return restriction?.pattern ? 'swift.cbprplus.02' : 'E&I';

    case 'BizMsgIdr':
      return 'MSG202607030001';

    case 'MsgDefIdr':
      return 'camt.053.001.08';

    case 'Cd':
      return 'ABCDE';

    case 'MmbId':
      return 'ABC123';

    default:
      break;
  }

  switch (restriction?.base) {
    case 'boolean':
      return false;

    default:
      return '';
  }
}

export function buildDefaultValues(data) {
  const defaultValues = {};

  traverseTree(data.appHdr.element, (node, path) => {
    const { element_type } = node;

    if (element_type.type !== 'simple_type') {
      return;
    }

    setNestedValue(defaultValues, path, getDefaultValue(element_type, node));
  });

  return defaultValues;
}
