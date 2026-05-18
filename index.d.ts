declare module 'react-native-snap-carousel' {
  import { Component, FC } from 'react';
  import { ViewStyle, StyleProp } from 'react-native';

  export class Carousel extends Component<any> {}
  export const Pagination: FC<any>;
  export const ParallaxImage: FC<any>;
  export function getInputRangeFromIndexes(...args: any[]): any[];

  export default Carousel;
}