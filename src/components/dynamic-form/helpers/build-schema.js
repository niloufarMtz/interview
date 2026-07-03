import { z } from 'zod';

import { schemaHelper } from 'src/components/hook-form';

function createFieldSchema(node) {
  const { restriction } = node.element_type;
  
  const base = restriction?.base;
  const type = restriction?.restriction_type;

  switch (type) {
    case 'enum_restriction':
      return z.enum(restriction.children);

    case 'pattern_restriction': {
      let schema = z.string();

      if (restriction.pattern) {
        schema = schema.regex(new RegExp(restriction.pattern));
      }

      return schema;
    }

    case 'min_max_restriction': {
      let schema = z.string();

      if (restriction.minLength) {
        schema = schema.min(Number(restriction.minLength));
      }

      if (restriction.maxLength) {
        schema = schema.max(Number(restriction.maxLength));
      }

      return schema;
    }

    case 'min_max_pattern_restriction': {
      let schema = z.string();

      if (restriction.minLength) {
        schema = schema.min(Number(restriction.minLength));
      }

      if (restriction.maxLength) {
        schema = schema.max(Number(restriction.maxLength));
      }

      if (restriction.pattern) {
        schema = schema.regex(new RegExp(restriction.pattern));
      }

      return schema;
    }

    case 'basic_restriction':
    default:
      switch (base) {
        case 'boolean':
          return z.boolean();

        case 'dateTime':
          return schemaHelper.date();

        case 'string':
        default:
          return z.string();
      }
  }
}

function applyRequired(schema, node) {
  return node.min === 0 ? schema.optional() : schema;
}

function buildNode(node) {
  const { element_type } = node;

  switch (element_type.type) {
    case 'simple_type': {
      const schema = applyRequired(createFieldSchema(node), node);
      return schema;
    }

    case 'element_sequence':
    case 'choice': {
      const shape = {};

      (element_type.children ?? []).forEach((group) => {
        group.forEach((child) => {
          shape[child.name] = buildNode(child);
        });
      });

      const schema = applyRequired(z.object(shape), node);
      return schema;
    }

    default:
      throw new Error(`Unsupported type: ${element_type.type}`);
  }
}

export function buildSchema(data) {
  const root = data.appHdr.element;

  return z.object({
    [root.name]: buildNode(root),
  });
}
