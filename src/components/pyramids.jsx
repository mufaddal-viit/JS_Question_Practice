import React, { useState } from "react";
import Pyramid from "./Pyramid";
import Modal from "./Modal";

const data = [
  {
    id: 1,
    title: "Right-Aligned Pyramid",
    generate: (n, star) => {
      let result = "";
      for (let i = 1; i <= n; i++) {
        result += String(star + " ").repeat(i) + "\n";
      }
      return result;
    },
    code: (n, character = "*") => {
      return `
for (let i = 1; i <= ${n}; i++) {
  console.log("${character}".repeat(i));
}
    `;
    },
  },
  {
    id: 2,
    title: "Inverted Pyramid",
    generate: (n, star) => {
      let result = "";
      for (let i = n; i >= 1; i--) {
        result += String(star + " ").repeat(i) + "\n";
      }
      return result;
    },
    code: (n, character) => {
      return `
for (let i = ${n}; i >= 1; i--) {
  console.log("${character}".repeat(i));
}
    `;
    },
  },
  {
    id: 3,
    title: "Right-Aligned Star Pyramid",
    generate: (n, star) => {
      let result = "";
      for (let i = 1; i <= n; i++) {
        const spaces = " ".repeat((n - i) * 2); // 2 spaces per unit for better alignment
        const stars = Array(i).fill(star).join(" ");
        result += spaces + stars + "\n";
      }
      return result;
    },
    code: (n, character = "*") => {
      return `
for (let i = 1; i <= ${n}; i++) {
  const spaces = " ".repeat((${n} - i) * 2);
  const stars = Array(i).fill("${character}").join(" ");
  console.log(spaces + stars);
}
    `;
    },
  },
  {
    id: 4,
    title: "Inverted Right-Aligned Star Pyramid",
    generate: (n, star) => {
      let result = "";
      for (let i = 1; i <= n; i++) {
        const spaces = " ".repeat((i - 1) * 2);
        const stars = Array(n - i + 1)
          .fill(star)
          .join(" ");
        result += spaces + stars + "\n";
      }
      return result;
    },
    code: (n, character = "*") => {
      return `
for (let i = 1; i <= ${n}; i++) {
  const spaces = " ".repeat((i - 1) * 2);
  const stars = Array(${n} - i + 1).fill("${character}").join(" ");
  console.log(spaces + stars);
}
    `;
    },
  },
  {
    id: 5,
    title: "Centered Full Star Pyramid",
    generate: (n, star) => {
      let result = "";
      for (let i = 1; i <= n; i++) {
        const spaces = " ".repeat((n - i) * 2); // 2 spaces per level
        const stars = Array(2 * i - 1)
          .fill(star)
          .join(" ");
        result += spaces + stars + "\n";
      }
      return result;
    },
    code: (n, character = "*") => {
      return `
for (let i = 1; i <= ${n}; i++) {
  const spaces = " ".repeat((${n} - i) * 2);
  const stars = Array(2 * i - 1).fill("${character}").join(" ");
  console.log(spaces + stars);
}
    `;
    },
  },
  {
    id: 6,
    title: "Centered Hollow Star Pyramid",
    generate: (n, star) => {
      let result = "";
      for (let i = 1; i <= n; i++) {
        const spacesBefore = " ".repeat((n - i) * 2);

        if (i === 1) {
          result += spacesBefore + star + "\n";
        } else if (i === n) {
          const fullRow = Array(2 * n - 1)
            .fill(star)
            .join(" ");
          result += fullRow + "\n";
        } else {
          const spacesBetween = " ".repeat((2 * i - 3) * 2); // inner spaces
          result += spacesBefore + star + spacesBetween + star + "\n";
        }
      }
      return result;
    },
    code: (n, character = "*") => {
      return `
for (let i = 1; i <= ${n}; i++) {
  const spacesBefore = " ".repeat((${n} - i) * 2);

  if (i === 1) {
    console.log(spacesBefore + "${character}");
  } else if (i === ${n}) {
    const fullRow = Array(2 * ${n} - 1).fill("${character}").join(" ");
    console.log(fullRow);
  } else {
    const spacesBetween = " ".repeat((2 * i - 3) * 2);
    console.log(spacesBefore + "${character}" + spacesBetween + "${character}");
  }
}
    `;
    },
  },
  {
    id: 7,
    title: "Centered Full Star Diamond",
    generate: (n, star) => {
      let result = "";

      // Top half
      for (let i = 1; i <= n; i++) {
        const spaces = " ".repeat((n - i) * 2);
        const stars = Array(2 * i - 1)
          .fill(star)
          .join(" ");
        result += spaces + stars + "\n";
      }

      // Bottom half
      for (let i = n - 1; i >= 1; i--) {
        const spaces = " ".repeat((n - i) * 2);
        const stars = Array(2 * i - 1)
          .fill(star)
          .join(" ");
        result += spaces + stars + "\n";
      }

      return result;
    },
    code: (n, character = "*") => {
      return `
/* Top half */
for (let i = 1; i <= ${n}; i++) {
  const spaces = " ".repeat((${n} - i) * 2);
  const stars = Array(2 * i - 1).fill("${character}").join(" ");
  console.log(spaces + stars);
}

/* Bottom half */
for (let i = ${n} - 1; i >= 1; i--) {
  const spaces = " ".repeat((${n} - i) * 2);
  const stars = Array(2 * i - 1).fill("${character}").join(" ");
  console.log(spaces + stars);
}
    `;
    },
  },
];

function Pyramids({ searchTerm }) {
  const [selectedCode, setSelectedCode] = useState(null); // modal code
  // console.log(searchTerm);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
      {searchTerm !== ""
        ? data
            .filter((item) =>
              item.title.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((pyramid) => (
              // console.log(pyramid);
              <Pyramid
                key={pyramid.id}
                id={pyramid.id}
                code={pyramid.code}
                title={pyramid.title}
                generate={pyramid.generate}
                setSelectedCode={setSelectedCode}
              />
            ))
        : data.map((pyramid) => (
            <Pyramid
              key={pyramid.id}
              id={pyramid.id}
              code={pyramid.code}
              title={pyramid.title}
              generate={pyramid.generate}
              setSelectedCode={setSelectedCode}
            />
          ))}

      {/*  Modal for showing code */}
      {selectedCode && (
        <Modal setSelectedCode={setSelectedCode} selectedCode={selectedCode} />
      )}
    </div>
  );
}

export default Pyramids;
