import React from 'react';
import WindowControls from "#components/WindowControls.jsx";
import {Mail, Search} from "lucide-react";
import {gallery, photosLinks} from "#constants";
import useWindowStore from "#store/window.js";
import windowWrapper from "#hoc/WindowWrapper.jsx";

const Photos = () => {
    const {openWindow} = useWindowStore();
    return (
      <>
          <di id="window-header">
              <WindowControls target="photos" />
              <div className="w-full flex justify-end items-center gap-3 text-gray-500">
                  <Mail className="icon"/>
                  <Search className="icon"/>
              </div>
          </di>

          <div className="flex w-full">
              <div className="sidebar">
                  <h2>Photos</h2>

                  <ul>
                      {photosLinks.map(({id, icon, title}) => (
                          <li key={id}>
                              <img src={icon} alt={title} />
                              <p>{title}</p>
                          </li>
                      ))}
                  </ul>
              </div>

                  <div className="gallery">
                      <ul>
                          {gallery.map(({id, img}) => (
                              <li
                                  key={id}
                                  onClick={() => openWindow("imgfile", {
                                      id,
                                      name: "Gallery Image",
                                      icon: "/images/image.png",
                                      kind: "file",
                                      fileType: "img",
                                      imageUrl: img
                                  })}
                              >
                                  <img src={img} alt={`Gallery Image ${id}`} />

                              </li>
                          ))}
                      </ul>
                  </div>
          </div>
      </>
    );
};

const photosWindow = windowWrapper(Photos, "photos")

export default photosWindow;