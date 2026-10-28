import {
  forwardRef,
  type ComponentRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';
import { View as RNView, type ViewProps } from 'react-native';

type ViewRef = ComponentRef<typeof RNView>;

// Anotación explícita del tipo exportado: evita TS2742 (el tipo inferido
// referenciaría una ruta interna de react-native no portable).
export const View: ForwardRefExoticComponent<
  ViewProps & RefAttributes<ViewRef>
> = forwardRef<ViewRef, ViewProps>(({ style, ...otherProps }, ref) => {
  return (
    <RNView
      ref={ref}
      style={[{ backgroundColor: 'transparent' }, style]}
      {...otherProps}
    />
  );
});
