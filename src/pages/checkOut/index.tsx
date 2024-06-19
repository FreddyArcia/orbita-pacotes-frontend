import CheckoutOrganism, {
  CheckoutOrganismType,
} from "../../components/organisms/checkOut";

export const CheckOutPage = ({
  setLayoutType,
}: CheckoutOrganismType) => {
  return (
    <CheckoutOrganism
      setLayoutType={setLayoutType}
    />
  );
};
