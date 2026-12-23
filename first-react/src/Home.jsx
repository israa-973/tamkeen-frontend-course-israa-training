import React from 'react'
import { useRef } from 'react';

const Home = () => {
  const ref1 = useRef()
  const ref2 = useRef()
  const ref3 = useRef(0)
  return (
    <><h1>Home</h1>

<section style={{ minHeight: "100vh" }}><div><h1>1</h1>
<button onClick={() => {
  console.log(ref1.current, ref2.current);

  ref1.current.scrollIntoView();
  ref2.current.focus();
console.log(ref1.current, ref2.current);
  ref3.current = ref3.current + 1;
  console.log(ref3.current);
}}>Go</button>
</div></section>
  <section style={{ minHeight: "100vh" }}><div><h1>2</h1></div></section>
  <section style={{ minHeight: "100vh" }}><div><h1>3</h1></div></section>
  <section><div><h1>4</h1></div></section>
  <section ref={ref1}>
  <div>
    <h1>5</h1>
    <input type="text" ref={ref2} />
  </div>
</section>
  </>
  )
}

export default Home;