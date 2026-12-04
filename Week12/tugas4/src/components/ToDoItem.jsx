export default function ToDoItem(props) {
    return (
      <li
        onClick={() => {
          props.onChecked(props.id);
        }}
      >
        {props.text}
      </li>
    );
  }