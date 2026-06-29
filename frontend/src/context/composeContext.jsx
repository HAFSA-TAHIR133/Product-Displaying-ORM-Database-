import { ProductProvider } from './ProductContext.jsx';

const composeProviders = (...providers) => ({ children }) => {
  return providers.reduceRight(
    (child, Provider) => <Provider>{child}</Provider>,
    children
  );
};

const ComposedAllProviders = composeProviders(
  ProductProvider
);

export default function Providers({ children }) {
  return <ComposedAllProviders>{children}</ComposedAllProviders>;
}
