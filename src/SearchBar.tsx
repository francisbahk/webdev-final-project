type Props = {
  readonly searchText: string;
  readonly onSearchTextChange: (t: string) => void;
};

const SearchInput = ({
  searchText,
  onSearchTextChange,
}: Props) => {
  return (
    <div>
      <legend>Search Comment!</legend>
      <input
        value={searchText}
        onChange={(event) => onSearchTextChange(event.target.value)}
      />
    </div>
  );
};

export default SearchInput;