type Props = { 
  readonly comment: string;
};

const ShopingList = ({ 
  comment,
}: Props) => (
  <div>
    <p>
      <text style={{fontWeight: "bold"}}>{comment}</text>
    </p>
  </div>
);

export default ShopingList;