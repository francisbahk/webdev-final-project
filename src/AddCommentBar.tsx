import { MouseEventHandler } from "react";

type Props = {
  readonly commentName: string;
  readonly onCommentNameChange: (t: string) => void;
  readonly onCommentButtonClick: MouseEventHandler<HTMLButtonElement>;
};

const SearchInput = ({
  commentName,
  onCommentNameChange,
  onCommentButtonClick,
}: Props) => {
  return (
    <div>
      <legend>Add a Comment!</legend>
      <input
        value={commentName} onChange={(event) => onCommentNameChange(event.target.value)}     />
      <button disabled={!commentName} onClick={onCommentButtonClick}>
        Add!
      </button>
    </div>
  );
};

export default SearchInput;