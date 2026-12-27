import WindowControls from './window-controls';

function WindowTopBar(props) {
  const resizeWindow = () => {
    props.widthHandler(props.currentWidth === props.baseWidth ? 'w-[95%]' : props.baseWidth);
    props.heightHandler(props.currentHeight === props.baseHeight ? 'h-[85%]' : props.baseHeight);
  };

  return (
    <div
      className="h-9 px-3.5 grid grid-cols-[3rem,1fr,3rem] items-center bg-blackpalette-600 dark:bg-blackpalette-900 text-whitepalette"
      onDoubleClick={resizeWindow}
    >
      <WindowControls onClose={() => props.showTerminal(false)} onResize={resizeWindow} />
      <span className="text-center text-sm truncate">{props.title}</span>
    </div>
  );
}

export default WindowTopBar;
