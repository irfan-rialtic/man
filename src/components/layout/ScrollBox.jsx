import useChainedScroll from "../../hooks/useChainedScroll";

// Wraps a page's content so it fits under the title on any screen height. If the content
// is taller than the screen it scrolls inside the box; at the box's edges (or when
// nothing overflows) the page itself takes over and snaps to the next section.
function ScrollBox({ as: Tag = "div", className = "", children, ...rest }) {
  const scroll = useChainedScroll();
  return (
    <Tag className={`scroll-box ${className}`} {...scroll} {...rest}>
      {children}
    </Tag>
  );
}

export default ScrollBox;
