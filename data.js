var APP_DATA = {
  "scenes": [
    {
      "id": "0-living",
      "name": "LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.05379439475324155,
        "pitch": 0.05775457895036595,
        "fov": 1.335888521808506
      },
      "linkHotspots": [
        {
          "yaw": 0.30272566391418465,
          "pitch": 0.10137946604804071,
          "rotation": 3.141592653589793,
          "target": "2-courtyard"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-dinning",
      "name": "DINNING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.07991007124105565,
          "pitch": 0.18413986597658294,
          "rotation": 3.141592653589793,
          "target": "1-dinning"
        },
        {
          "yaw": 0.7498282293857379,
          "pitch": 0.1294963175151871,
          "rotation": 4.71238898038469,
          "target": "7-washbasin"
        },
        {
          "yaw": 1.4082432260449842,
          "pitch": 0.3577933041390793,
          "rotation": 1.5707963267948966,
          "target": "0-living"
        },
        {
          "yaw": 2.910625721047234,
          "pitch": 0.345604064921039,
          "rotation": 1.5707963267948966,
          "target": "2-courtyard"
        },
        {
          "yaw": 0.7881020030751866,
          "pitch": -0.033451257610977336,
          "rotation": 1.5707963267948966,
          "target": "8-prayer"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-courtyard",
      "name": "COURTYARD",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.26084451132222064,
          "pitch": 0.2062087071323706,
          "rotation": 3.141592653589793,
          "target": "2-courtyard"
        },
        {
          "yaw": 1.4637866807958684,
          "pitch": 0.05355391976335966,
          "rotation": 3.141592653589793,
          "target": "1-dinning"
        },
        {
          "yaw": 2.3581506668985597,
          "pitch": 0.14781519798599518,
          "rotation": 1.5707963267948966,
          "target": "0-living"
        },
        {
          "yaw": 0.40324117431907247,
          "pitch": -0.09353420090063835,
          "rotation": 0,
          "target": "4-stair"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-5",
      "name": "5",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0,
          "pitch": 0,
          "rotation": 3.141592653589793,
          "target": "1-dinning"
        },
        {
          "yaw": -2.6076398481048777,
          "pitch": 0.2185234413539412,
          "rotation": 3.141592653589793,
          "target": "8-prayer"
        },
        {
          "yaw": -0.33079245643684096,
          "pitch": -0.015873959654697956,
          "rotation": 6.283185307179586,
          "target": "4-stair"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-stair",
      "name": "STAIR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.19382971384342618,
          "pitch": 0.03205472892771155,
          "rotation": 3.141592653589793,
          "target": "1-dinning"
        },
        {
          "yaw": 1.2568280969907377,
          "pitch": 0.14983938299740984,
          "rotation": 7.853981633974483,
          "target": "2-courtyard"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-7",
      "name": "7",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.5439236761181832,
          "pitch": 0.16278012891517335,
          "rotation": 0,
          "target": "4-stair"
        },
        {
          "yaw": -0.6444810007178123,
          "pitch": 0.14941238570754756,
          "rotation": 3.141592653589793,
          "target": "1-dinning"
        },
        {
          "yaw": -0.5841407418985618,
          "pitch": -0.024221952638608713,
          "rotation": 1.5707963267948966,
          "target": "7-washbasin"
        },
        {
          "yaw": 0.25704790192568794,
          "pitch": 0.03914767505760075,
          "rotation": 3.141592653589793,
          "target": "2-courtyard"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-8",
      "name": "8",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0,
          "pitch": 0,
          "rotation": 0,
          "target": "4-stair"
        },
        {
          "yaw": -0.30890749847827337,
          "pitch": 0.0668077428618048,
          "rotation": 3.141592653589793,
          "target": "2-courtyard"
        },
        {
          "yaw": -0.9228701965672705,
          "pitch": 0.045046925123388704,
          "rotation": 4.71238898038469,
          "target": "0-living"
        },
        {
          "yaw": -1.5167649887818087,
          "pitch": 0.20033181138282607,
          "rotation": 3.141592653589793,
          "target": "1-dinning"
        },
        {
          "yaw": -1.4787788534049184,
          "pitch": -0.18326885809750593,
          "rotation": 1.5707963267948966,
          "target": "8-prayer"
        },
        {
          "yaw": -1.4821918201099216,
          "pitch": -0.004122336155120365,
          "rotation": 4.71238898038469,
          "target": "7-washbasin"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-washbasin",
      "name": "WASHBASIN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.15012002980146377,
          "pitch": 0.2825484812197505,
          "rotation": 3.141592653589793,
          "target": "7-washbasin"
        },
        {
          "yaw": -2.0065440738590326,
          "pitch": 0.04918715972937626,
          "rotation": 9.42477796076938,
          "target": "2-courtyard"
        },
        {
          "yaw": 2.2120425177227965,
          "pitch": 0.203954377663095,
          "rotation": 3.141592653589793,
          "target": "8-prayer"
        },
        {
          "yaw": -0.7938306687511947,
          "pitch": 0.11642849276490175,
          "rotation": 3.141592653589793,
          "target": "1-dinning"
        },
        {
          "yaw": -2.749314408159437,
          "pitch": 0.2935996891357142,
          "rotation": 3.141592653589793,
          "target": "0-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-prayer",
      "name": "PRAYER",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.11808180688974801,
          "pitch": 0.20048757987899535,
          "rotation": 0,
          "target": "8-prayer"
        },
        {
          "yaw": 2.3210740386000044,
          "pitch": 0.05703779896916572,
          "rotation": 3.141592653589793,
          "target": "1-dinning"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-11",
      "name": "11",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.2964789966618291,
          "pitch": 0.4832439533696977,
          "rotation": 3.141592653589793,
          "target": "2-courtyard"
        },
        {
          "yaw": -0.415299420273179,
          "pitch": 0.05732709661493374,
          "rotation": 4.71238898038469,
          "target": "4-stair"
        },
        {
          "yaw": 0.8234471762808795,
          "pitch": 0.023259584040438597,
          "rotation": 1.5707963267948966,
          "target": "0-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-12",
      "name": "12",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.44064520535484775,
          "pitch": 0.14910683583298479,
          "rotation": 0,
          "target": "2-courtyard"
        },
        {
          "yaw": -2.018614708643291,
          "pitch": 0.10848591444206335,
          "rotation": 3.141592653589793,
          "target": "0-living"
        },
        {
          "yaw": 2.6323599319105444,
          "pitch": 0.24288218067152023,
          "rotation": 3.141592653589793,
          "target": "1-dinning"
        },
        {
          "yaw": -2.9874408610395236,
          "pitch": 0.06415122862159883,
          "rotation": 4.71238898038469,
          "target": "7-washbasin"
        },
        {
          "yaw": -2.831742719011075,
          "pitch": 0.07486396857835942,
          "rotation": 1.5707963267948966,
          "target": "8-prayer"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "ABID 360",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
