'use client';
import styled from 'styled-components';

export const Body = styled.div<{ primaryColor?: string }>`
  --primary-color: ${({ primaryColor }) => {
    return primaryColor ? `#${primaryColor}` : '#123333';
  }};
  background-color: var(--primary-color);
`;
