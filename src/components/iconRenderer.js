import React, { useMemo } from 'react';
import * as Icons from '@fluentui/react-icons';
import { Icon } from '@mui/material';

const IconRenderer = ({ iconName, filled = false, color, ...props }) => {
  const icon = useMemo(() => {
    if (filled) {
      return `${iconName}Filled`;
    }

    return `${iconName}Regular`;
  }, [filled, iconName]);

  const IconComponent = Icons[icon];

  return IconComponent ? (
    <Icon {...props} color={color}>
      <IconComponent color={color} />
    </Icon>
  ) : null;
};

export default IconRenderer;
