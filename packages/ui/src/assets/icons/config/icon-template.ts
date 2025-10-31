// @ts-nocheck
const defaultIconTemplate = (variables, { tpl }) => {
  const componentName = variables.componentName.replace('Svg', 'Icon');

  return tpl`
    ${variables.imports};
    ${variables.interfaces};
    import { Icon, IconProps } from '@/components/base';

    const SVGIcon = (${variables.props}) => (
      ${variables.jsx}
    );

    export const ${componentName} = (props: Omit<IconProps, 'Icon'>) => {
      return <Icon {...props} Icon={SVGIcon} />;
    };
  `;
};

module.exports = defaultIconTemplate;
