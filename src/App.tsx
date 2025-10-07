import './App.css';
import { useState } from 'react';
import SearchBarInput from './SearchBar';
import AddCommentBarInput from './AddCommentBar';
import CommentList from './CommentList';


export type Comment = { name: string; id: number };


const App = () => {
  const [comment, setComment] = useState('');
  const [search, setSearch] = useState('');
  const [commentList, addComment] = useState<Comment[]>([]);
  const [commentId, addCommentId] = useState(0);

  const onSearchBarChange = (t: string) => {
    setSearch(t);
  };

  const onCommentNameChange = (t: string) => {
    setComment(t);
  };

  const onCommentIdChange = (t: number) => {
    addCommentId(t)
  }

  const onCommentButtonClick = () => {
    addComment(commentList => [...commentList, { name: comment, id: commentId }]);
    onCommentIdChange(commentId + 1)
  };

  if (commentList.length === 0) {
    return (
      <div className="App">
        <text style={{ fontWeight: "bold", fontSize: 20 }}>Live Chat</text>
        <SearchBarInput
          searchText={search}
          onSearchTextChange={onSearchBarChange}
        />
        <p>
          There are no comments 😔
        </p>
        <AddCommentBarInput
          commentName={comment}
          onCommentNameChange={onCommentNameChange}
          onCommentButtonClick={onCommentButtonClick}
        />
      </div>
    );
  }
  else if (commentList.filter(x => x.name.toLowerCase().includes(search.toLowerCase())).length === 0) {
    return (
      <div className="App">
        <text style={{ fontWeight: "bold", fontSize: 20 }}>Live Chat</text>
        
        <SearchBarInput
          searchText={search}
          onSearchTextChange={onSearchBarChange}
        />
        <p>
          No comments found 😔
        </p>
        <AddCommentBarInput
          commentName={comment}
          onCommentNameChange={onCommentNameChange}
          onCommentButtonClick={onCommentButtonClick}
        />
      </div>
    );
  }
  return (
    <div className="App">
      <text style={{ fontWeight: "bold", fontSize: 20 }}>Live Chat</text>
      <SearchBarInput
        searchText={search}
        onSearchTextChange={onSearchBarChange}
      />
      <p>
        {
          commentList.filter(x => x.name.toLowerCase().includes(search.toLowerCase())).map(({ name, id }) => (
            <CommentList
            comment={name}
            />
          ))
        }
      </p>
      <AddCommentBarInput
        commentName={comment}
        onCommentNameChange={onCommentNameChange}
        onCommentButtonClick={onCommentButtonClick}
      />
    </div>
  );
};
export default App;