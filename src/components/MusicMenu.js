import React from 'react';

function MusicMenu({ activeItemInMenu, onSelect }) {
  const musicItems = [
    { key: "allSongs", label: "All Songs" },
    { key: "artists", label: "Artists" },
    { key: "albums", label: "Albums" }
  ];

  return (
    <table id="music-menu">
      <tbody>
        <tr>
          <th className="table-heading">
            Music <i className="fas fa-music"></i>
          </th>
        </tr>
        {musicItems.map(item => (
          <tr
            key={item.key}
            data-option={item.key}
            className={activeItemInMenu === item.key ? "active" : ""}
            onClick={() => onSelect(item.key)} // trigger parent callback
          >
            <td className="table-item">
              {item.label}
              <i className="fas fa-chevron-right"></i>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default MusicMenu;
