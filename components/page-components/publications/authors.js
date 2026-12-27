import { Fragment } from 'react';

const ME = 'Poltronieri';

/** "Andrea Poltronieri, Xavier Serra and Martín Rocamora" */
function Authors({ authors }) {
  return authors.map(({ given, family }, i) => {
    const name = [given, family].filter(Boolean).join(' ');
    const separator = i === 0 ? '' : i === authors.length - 1 ? ' and ' : ', ';
    return (
      <Fragment key={name}>
        {separator}
        {family === ME ? <strong className="underline decoration-wavy decoration-lime decoration-2 underline-offset-4">{name}</strong> : name}
      </Fragment>
    );
  });
}

export default Authors;
