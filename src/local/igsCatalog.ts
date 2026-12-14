export interface IgsPortSpec {
  name: string
  origin_mm: [number, number, number]
  axis: [number, number, number]
  od_mm: number
}

export interface SemiF78IgsPart {
  partNumber: string
  partName: string
  category: string
  kind: 'block' | 'component'
  igs_size: '1.125' | '1.500'
  standard: string
  stepFile: string
  rawStepUrl: string
  githubUrl: string
  size_bytes: number
  sha256: string
  ports: IgsPortSpec[]
  block_length_mm?: number
  block_width_mm?: number
  block_height_mm?: number
  bolt_z_mm?: number
  bolt_offsets_xy?: Array<[number, number]>
  straddle_span?: string
}

export const SEMI_F78_IGS_PARTS: SemiF78IgsPart[] = [
  {
    "partNumber": "MST-IGS-1.125-INLET-VCR",
    "partName": "MST Standard IGS 1.125\" C-Seal Inlet Terminal VCR-to-C-Seal Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.125-INLET-VCR.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.125-INLET-VCR.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.125-INLET-VCR.STEP",
    "size_bytes": 68041,
    "sha256": "4c766042a75330360ca32691e3be2dc64ffbb314aed15b03af6322108ef1c9a4",
    "ports": [
      {
        "name": "vcr_inlet",
        "origin_mm": [
          -29.29,
          0.0,
          9.0
        ],
        "axis": [
          -1.0,
          0.0,
          0.0
        ],
        "od_mm": 6.35
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          4.29,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      }
    ],
    "block_length_mm": 28.58,
    "block_width_mm": 28.58,
    "block_height_mm": 18.0
  },
  {
    "partNumber": "MST-IGS-1.125-OUTLET-VCR",
    "partName": "MST Standard IGS 1.125\" C-Seal Outlet Terminal C-Seal-to-VCR Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.125-OUTLET-VCR.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.125-OUTLET-VCR.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.125-OUTLET-VCR.STEP",
    "size_bytes": 66945,
    "sha256": "66cb8dd5bb6f70f8af1e9e5180d79396e1c1454b71d7394248a2cb8b22e5e152",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -4.29,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "vcr_outlet",
        "origin_mm": [
          29.29,
          0.0,
          9.0
        ],
        "axis": [
          1.0,
          0.0,
          0.0
        ],
        "od_mm": 6.35
      }
    ],
    "block_length_mm": 28.58,
    "block_width_mm": 28.58,
    "block_height_mm": 18.0
  },
  {
    "partNumber": "MST-IGS-1.125-2PORT",
    "partName": "MST Standard IGS 1.125\" C-Seal Modular 2-Port Flow-Through Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.125-2PORT.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.125-2PORT.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.125-2PORT.STEP",
    "size_bytes": 79258,
    "sha256": "0043f60f600583e3cdfe884931e525f70b4b1aee85240fe462d835a3f713f5b9",
    "ports": [
      {
        "name": "cseal_1",
        "origin_mm": [
          -9.5,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_2",
        "origin_mm": [
          9.5,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      }
    ],
    "block_length_mm": 39.0,
    "block_width_mm": 28.58,
    "block_height_mm": 18.0
  },
  {
    "partNumber": "MST-IGS-1.125-3PORT",
    "partName": "MST Standard IGS 1.125\" C-Seal Modular 3-Port Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.125-3PORT.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.125-3PORT.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.125-3PORT.STEP",
    "size_bytes": 96606,
    "sha256": "77f26c9b1899fd7d3a70cc891d03afe4a76f87c6d5f4164e4611b5fd3f016307",
    "ports": [
      {
        "name": "cseal_1",
        "origin_mm": [
          -9.5,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_2",
        "origin_mm": [
          0.0,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_3",
        "origin_mm": [
          9.5,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      }
    ],
    "block_length_mm": 39.0,
    "block_width_mm": 28.58,
    "block_height_mm": 18.0
  },
  {
    "partNumber": "MST-IGS-1.125-SPACER",
    "partName": "MST Standard IGS 1.125\" C-Seal MFC Center Support Spacer Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.125-SPACER.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.125-SPACER.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.125-SPACER.STEP",
    "size_bytes": 44854,
    "sha256": "de2a7e5057dc7d6f489c28bf2fa92459d22f3697c8067c453a436550b444dc6a",
    "ports": [],
    "block_length_mm": 46.0,
    "block_width_mm": 28.58,
    "block_height_mm": 18.0
  },
  {
    "partNumber": "MST-IGS-1.125-TEE",
    "partName": "MST Standard IGS 1.125\" C-Seal Modular 3-Way Branch Tee Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.125-TEE.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.125-TEE.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.125-TEE.STEP",
    "size_bytes": 119310,
    "sha256": "93ffdd7ec161e6a929e789cef38c746e32c45fa4175d67105d41bcfaa0a4c4bd",
    "ports": [
      {
        "name": "cseal_1",
        "origin_mm": [
          -9.5,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_2",
        "origin_mm": [
          9.5,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "side_bridge",
        "origin_mm": [
          0.0,
          23.29,
          8.1
        ],
        "axis": [
          0.0,
          1.0,
          0.0
        ],
        "od_mm": 4.8
      }
    ],
    "block_length_mm": 39.0,
    "block_width_mm": 28.58,
    "block_height_mm": 18.0
  },
  {
    "partNumber": "MST-IGS-1.125-ELBOW",
    "partName": "MST Standard IGS 1.125\" C-Seal Modular 90\u00b0 Corner Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.125-ELBOW.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.125-ELBOW.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.125-ELBOW.STEP",
    "size_bytes": 119310,
    "sha256": "941a7b15f38fe230e4006354f8ef6734ee06bc170293e3b1f209bdc6ebd2045f",
    "ports": [
      {
        "name": "cseal_1",
        "origin_mm": [
          -9.5,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_2",
        "origin_mm": [
          9.5,
          0.0,
          18.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "side_bridge",
        "origin_mm": [
          0.0,
          23.29,
          8.1
        ],
        "axis": [
          0.0,
          1.0,
          0.0
        ],
        "od_mm": 4.8
      }
    ],
    "block_length_mm": 39.0,
    "block_width_mm": 28.58,
    "block_height_mm": 18.0
  },
  {
    "partNumber": "MST-IGS-1.125-BRIDGE",
    "partName": "MST Standard IGS 1.125\" C-Seal Cross-Stick Manifold Bridge Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.125-BRIDGE.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.125-BRIDGE.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.125-BRIDGE.STEP",
    "size_bytes": 57590,
    "sha256": "ccce30657e9f3d202f6c06fe6f42b7a0714ed136a0f929bd1d747baae64b8f0c",
    "ports": [
      {
        "name": "bridge_1",
        "origin_mm": [
          0.0,
          -27.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "bridge_2",
        "origin_mm": [
          0.0,
          27.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      }
    ],
    "block_length_mm": 18.0,
    "block_width_mm": 28.58,
    "block_height_mm": 18.0
  },
  {
    "partNumber": "MST-IGS-1.500-INLET-VCR",
    "partName": "MST Standard IGS 1.500\" C-Seal Inlet Terminal VCR-to-C-Seal Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.500-INLET-VCR.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.500-INLET-VCR.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.500-INLET-VCR.STEP",
    "size_bytes": 71435,
    "sha256": "7f714ab8942db59af97aa80cb2e706d2074f3a94182a34eb6d0b4275a397d133",
    "ports": [
      {
        "name": "vcr_inlet",
        "origin_mm": [
          -37.05,
          0.0,
          11.0
        ],
        "axis": [
          -1.0,
          0.0,
          0.0
        ],
        "od_mm": 9.525
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          6.05,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      }
    ],
    "block_length_mm": 38.1,
    "block_width_mm": 38.1,
    "block_height_mm": 22.0
  },
  {
    "partNumber": "MST-IGS-1.500-OUTLET-VCR",
    "partName": "MST Standard IGS 1.500\" C-Seal Outlet Terminal C-Seal-to-VCR Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.500-OUTLET-VCR.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.500-OUTLET-VCR.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.500-OUTLET-VCR.STEP",
    "size_bytes": 65768,
    "sha256": "e23bbd1e4f33848c5980b2a1eba9e81f7eea8f080708b60cd5388e464f55c117",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -6.05,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "vcr_outlet",
        "origin_mm": [
          37.05,
          0.0,
          11.0
        ],
        "axis": [
          1.0,
          0.0,
          0.0
        ],
        "od_mm": 9.525
      }
    ],
    "block_length_mm": 38.1,
    "block_width_mm": 38.1,
    "block_height_mm": 22.0
  },
  {
    "partNumber": "MST-IGS-1.500-2PORT",
    "partName": "MST Standard IGS 1.500\" C-Seal Modular 2-Port Flow-Through Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.500-2PORT.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.500-2PORT.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.500-2PORT.STEP",
    "size_bytes": 79217,
    "sha256": "445de7d12be12aa4e88e9203c52904e4185310cf797ff34c883fdaea9204713a",
    "ports": [
      {
        "name": "cseal_1",
        "origin_mm": [
          -12.0,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_2",
        "origin_mm": [
          12.0,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      }
    ],
    "block_length_mm": 50.0,
    "block_width_mm": 38.1,
    "block_height_mm": 22.0
  },
  {
    "partNumber": "MST-IGS-1.500-3PORT",
    "partName": "MST Standard IGS 1.500\" C-Seal Modular 3-Port Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.500-3PORT.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.500-3PORT.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.500-3PORT.STEP",
    "size_bytes": 96587,
    "sha256": "b376dfad273c1888437cfd19c5aa48cdbbffe2300bb8e14e46ca7a7c5d918442",
    "ports": [
      {
        "name": "cseal_1",
        "origin_mm": [
          -12.0,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_2",
        "origin_mm": [
          0.0,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_3",
        "origin_mm": [
          12.0,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      }
    ],
    "block_length_mm": 50.0,
    "block_width_mm": 38.1,
    "block_height_mm": 22.0
  },
  {
    "partNumber": "MST-IGS-1.500-SPACER",
    "partName": "MST Standard IGS 1.500\" C-Seal MFC Center Support Spacer Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.500-SPACER.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.500-SPACER.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.500-SPACER.STEP",
    "size_bytes": 44779,
    "sha256": "b2fb86279255fe8089fa618950e38ffa92661be68f40c925b79b1b2369405118",
    "ports": [],
    "block_length_mm": 58.0,
    "block_width_mm": 38.1,
    "block_height_mm": 22.0
  },
  {
    "partNumber": "MST-IGS-1.500-TEE",
    "partName": "MST Standard IGS 1.500\" C-Seal Modular 3-Way Branch Tee Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.500-TEE.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.500-TEE.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.500-TEE.STEP",
    "size_bytes": 119278,
    "sha256": "37704901aa54eb8c1628bbc115e856465132430733ad8c995182e630b0a8358c",
    "ports": [
      {
        "name": "cseal_1",
        "origin_mm": [
          -12.0,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_2",
        "origin_mm": [
          12.0,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "side_bridge",
        "origin_mm": [
          0.0,
          30.05,
          9.9
        ],
        "axis": [
          0.0,
          1.0,
          0.0
        ],
        "od_mm": 6.4
      }
    ],
    "block_length_mm": 50.0,
    "block_width_mm": 38.1,
    "block_height_mm": 22.0
  },
  {
    "partNumber": "MST-IGS-1.500-ELBOW",
    "partName": "MST Standard IGS 1.500\" C-Seal Modular 90\u00b0 Corner Substrate Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.500-ELBOW.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.500-ELBOW.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.500-ELBOW.STEP",
    "size_bytes": 119278,
    "sha256": "f269ebc774f9152b2b1c273615db49cf6541830c77b0c1befb6f28292c138fde",
    "ports": [
      {
        "name": "cseal_1",
        "origin_mm": [
          -12.0,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_2",
        "origin_mm": [
          12.0,
          0.0,
          22.0
        ],
        "axis": [
          0.0,
          0.0,
          1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "side_bridge",
        "origin_mm": [
          0.0,
          30.05,
          9.9
        ],
        "axis": [
          0.0,
          1.0,
          0.0
        ],
        "od_mm": 6.4
      }
    ],
    "block_length_mm": 50.0,
    "block_width_mm": 38.1,
    "block_height_mm": 22.0
  },
  {
    "partNumber": "MST-IGS-1.500-BRIDGE",
    "partName": "MST Standard IGS 1.500\" C-Seal Cross-Stick Manifold Bridge Block",
    "category": "igs_block",
    "kind": "block",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/blocks/MST-IGS-1.500-BRIDGE.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/blocks/MST-IGS-1.500-BRIDGE.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/blocks/MST-IGS-1.500-BRIDGE.STEP",
    "size_bytes": 57703,
    "sha256": "a8bf661fe7162880ed55a2e87904e519fab41e17fac828d7dd7aa19c956687e4",
    "ports": [
      {
        "name": "bridge_1",
        "origin_mm": [
          0.0,
          -34.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "bridge_2",
        "origin_mm": [
          0.0,
          34.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      }
    ],
    "block_length_mm": 24.0,
    "block_width_mm": 38.1,
    "block_height_mm": 22.0
  },
  {
    "partNumber": "MST-IGS-1.125-VALVE_MANUAL",
    "partName": "MST Standard IGS 1.125\" C-Seal Surface-Mount Manual Diaphragm Valve",
    "category": "igs_valve_manual",
    "kind": "component",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.125-VALVE_MANUAL.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.125-VALVE_MANUAL.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.125-VALVE_MANUAL.STEP",
    "size_bytes": 78017,
    "sha256": "36c4c51153753f471a97ccd63957265368f74418a2129a62e84f7188f41c4710",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      }
    ],
    "bolt_z_mm": 12.0,
    "bolt_offsets_xy": [
      [
        -13.5,
        -9.5
      ],
      [
        -13.5,
        9.5
      ],
      [
        13.5,
        -9.5
      ],
      [
        13.5,
        9.5
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.125-VALVE_PNEUMATIC",
    "partName": "MST Standard IGS 1.125\" C-Seal Surface-Mount Pneumatic Diaphragm Valve",
    "category": "igs_valve_pneumatic",
    "kind": "component",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.125-VALVE_PNEUMATIC.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.125-VALVE_PNEUMATIC.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.125-VALVE_PNEUMATIC.STEP",
    "size_bytes": 73909,
    "sha256": "36ff1ae3d0474465d69eaf3aa4887330ca7ead8cd34abd4c2a5e6728c9195b1e",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      }
    ],
    "bolt_z_mm": 12.0,
    "bolt_offsets_xy": [
      [
        -13.5,
        -9.5
      ],
      [
        -13.5,
        9.5
      ],
      [
        13.5,
        -9.5
      ],
      [
        13.5,
        9.5
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.125-CHECK_VALVE",
    "partName": "MST Standard IGS 1.125\" C-Seal Surface-Mount Check Valve",
    "category": "igs_check_valve",
    "kind": "component",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.125-CHECK_VALVE.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.125-CHECK_VALVE.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.125-CHECK_VALVE.STEP",
    "size_bytes": 65773,
    "sha256": "7b78811e241c1de36e35283ab516697931267b540104106d981a504014ec226d",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      }
    ],
    "bolt_z_mm": 12.0,
    "bolt_offsets_xy": [
      [
        -13.5,
        -9.5
      ],
      [
        -13.5,
        9.5
      ],
      [
        13.5,
        -9.5
      ],
      [
        13.5,
        9.5
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.125-REGULATOR",
    "partName": "MST Standard IGS 1.125\" C-Seal Surface-Mount UHP Pressure Regulator",
    "category": "igs_regulator",
    "kind": "component",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.125-REGULATOR.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.125-REGULATOR.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.125-REGULATOR.STEP",
    "size_bytes": 59132,
    "sha256": "103f6c08a9ec5ce1f811579a2bb276941c8babd32dcaae0650b8853e22dfbbd5",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      }
    ],
    "bolt_z_mm": 12.0,
    "bolt_offsets_xy": [
      [
        -13.5,
        -9.5
      ],
      [
        -13.5,
        9.5
      ],
      [
        13.5,
        -9.5
      ],
      [
        13.5,
        9.5
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.125-MFC",
    "partName": "MST Standard IGS 1.125\" C-Seal Surface-Mount Down-Mount Mass Flow Controller (MFC)",
    "category": "igs_mfc",
    "kind": "component",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.125-MFC.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.125-MFC.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.125-MFC.STEP",
    "size_bytes": 96239,
    "sha256": "aa405aeab18430dafe5223970bcf5381ac64f48f169251d5d81069ef57842675",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -33.4,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          33.4,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      }
    ],
    "bolt_z_mm": 15.0,
    "bolt_offsets_xy": [
      [
        -37.0,
        -9.5
      ],
      [
        -37.0,
        9.5
      ],
      [
        37.0,
        -9.5
      ],
      [
        37.0,
        9.5
      ]
    ],
    "straddle_span": "mfc_with_spacer"
  },
  {
    "partNumber": "MST-IGS-1.125-FILTER",
    "partName": "MST Standard IGS 1.125\" C-Seal Surface-Mount Vertical Canister UHP Gas Filter",
    "category": "igs_filter",
    "kind": "component",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.125-FILTER.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.125-FILTER.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.125-FILTER.STEP",
    "size_bytes": 79122,
    "sha256": "b7fd018eae4c37f3e55a8450e8ceb795a363591cd2059b8a5117374319ee3d13",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      }
    ],
    "bolt_z_mm": 12.0,
    "bolt_offsets_xy": [
      [
        -13.5,
        -9.5
      ],
      [
        -13.5,
        9.5
      ],
      [
        13.5,
        -9.5
      ],
      [
        13.5,
        9.5
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.125-PRESSURE_TRANSDUCER",
    "partName": "MST Standard IGS 1.125\" C-Seal Surface-Mount Pressure Transducer Assembly",
    "category": "igs_pressure_transducer",
    "kind": "component",
    "igs_size": "1.125",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.125-PRESSURE_TRANSDUCER.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.125-PRESSURE_TRANSDUCER.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.125-PRESSURE_TRANSDUCER.STEP",
    "size_bytes": 88045,
    "sha256": "b94936a91364bb5060b38a062e398692926d1b385e93894148bc12a39e35655c",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          10.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 4.8
      }
    ],
    "bolt_z_mm": 12.0,
    "bolt_offsets_xy": [
      [
        -13.5,
        -9.5
      ],
      [
        -13.5,
        9.5
      ],
      [
        13.5,
        -9.5
      ],
      [
        13.5,
        9.5
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.500-VALVE_MANUAL",
    "partName": "MST Standard IGS 1.500\" C-Seal Surface-Mount Manual Diaphragm Valve",
    "category": "igs_valve_manual",
    "kind": "component",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.500-VALVE_MANUAL.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.500-VALVE_MANUAL.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.500-VALVE_MANUAL.STEP",
    "size_bytes": 78326,
    "sha256": "e2b85a6453c2bbde6e476fa449e60e936c725f37459a55cd63dad16fb8e6dbe9",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      }
    ],
    "bolt_z_mm": 15.36,
    "bolt_offsets_xy": [
      [
        -17.5,
        -13.0
      ],
      [
        -17.5,
        13.0
      ],
      [
        17.5,
        -13.0
      ],
      [
        17.5,
        13.0
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.500-VALVE_PNEUMATIC",
    "partName": "MST Standard IGS 1.500\" C-Seal Surface-Mount Pneumatic Diaphragm Valve",
    "category": "igs_valve_pneumatic",
    "kind": "component",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.500-VALVE_PNEUMATIC.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.500-VALVE_PNEUMATIC.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.500-VALVE_PNEUMATIC.STEP",
    "size_bytes": 74118,
    "sha256": "3380d61c8f9b92e5fadf6245bff15984199c23b08f9e7bb22898ab700fb9c413",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      }
    ],
    "bolt_z_mm": 15.36,
    "bolt_offsets_xy": [
      [
        -17.5,
        -13.0
      ],
      [
        -17.5,
        13.0
      ],
      [
        17.5,
        -13.0
      ],
      [
        17.5,
        13.0
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.500-CHECK_VALVE",
    "partName": "MST Standard IGS 1.500\" C-Seal Surface-Mount Check Valve",
    "category": "igs_check_valve",
    "kind": "component",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.500-CHECK_VALVE.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.500-CHECK_VALVE.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.500-CHECK_VALVE.STEP",
    "size_bytes": 65942,
    "sha256": "819363a027bab939fa0f680acac623dc771b151f8cd59dce7595956d3e47ae52",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      }
    ],
    "bolt_z_mm": 15.36,
    "bolt_offsets_xy": [
      [
        -17.5,
        -13.0
      ],
      [
        -17.5,
        13.0
      ],
      [
        17.5,
        -13.0
      ],
      [
        17.5,
        13.0
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.500-REGULATOR",
    "partName": "MST Standard IGS 1.500\" C-Seal Surface-Mount UHP Pressure Regulator",
    "category": "igs_regulator",
    "kind": "component",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.500-REGULATOR.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.500-REGULATOR.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.500-REGULATOR.STEP",
    "size_bytes": 59309,
    "sha256": "0885d1eac1b92fd3dead00f08e0c5562e98798b2435336b81b020f7ad6257782",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      }
    ],
    "bolt_z_mm": 15.36,
    "bolt_offsets_xy": [
      [
        -17.5,
        -13.0
      ],
      [
        -17.5,
        13.0
      ],
      [
        17.5,
        -13.0
      ],
      [
        17.5,
        13.0
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.500-MFC",
    "partName": "MST Standard IGS 1.500\" C-Seal Surface-Mount Down-Mount Mass Flow Controller (MFC)",
    "category": "igs_mfc",
    "kind": "component",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.500-MFC.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.500-MFC.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.500-MFC.STEP",
    "size_bytes": 96672,
    "sha256": "eb927e4569f56c381245d17fe5c1681e9a1fc52442edbec4285bfe49fbe2adc9",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -42.4,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          42.4,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      }
    ],
    "bolt_z_mm": 19.2,
    "bolt_offsets_xy": [
      [
        -46.5,
        -13.0
      ],
      [
        -46.5,
        13.0
      ],
      [
        46.5,
        -13.0
      ],
      [
        46.5,
        13.0
      ]
    ],
    "straddle_span": "mfc_with_spacer"
  },
  {
    "partNumber": "MST-IGS-1.500-FILTER",
    "partName": "MST Standard IGS 1.500\" C-Seal Surface-Mount Vertical Canister UHP Gas Filter",
    "category": "igs_filter",
    "kind": "component",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.500-FILTER.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.500-FILTER.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.500-FILTER.STEP",
    "size_bytes": 79369,
    "sha256": "766d4bdc248b75f1fc0ae25950cf3b0f09aeba416e7e417f255cb53844244fc4",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      }
    ],
    "bolt_z_mm": 15.36,
    "bolt_offsets_xy": [
      [
        -17.5,
        -13.0
      ],
      [
        -17.5,
        13.0
      ],
      [
        17.5,
        -13.0
      ],
      [
        17.5,
        13.0
      ]
    ],
    "straddle_span": "standard_2block"
  },
  {
    "partNumber": "MST-IGS-1.500-PRESSURE_TRANSDUCER",
    "partName": "MST Standard IGS 1.500\" C-Seal Surface-Mount Pressure Transducer Assembly",
    "category": "igs_pressure_transducer",
    "kind": "component",
    "igs_size": "1.500",
    "standard": "SEMI F78 / IGS",
    "stepFile": "step/components/MST-IGS-1.500-PRESSURE_TRANSDUCER.STEP",
    "rawStepUrl": "https://raw.githubusercontent.com/mst-sg/semi-f78-igs-step-library/main/step/components/MST-IGS-1.500-PRESSURE_TRANSDUCER.STEP",
    "githubUrl": "https://github.com/mst-sg/semi-f78-igs-step-library/blob/main/step/components/MST-IGS-1.500-PRESSURE_TRANSDUCER.STEP",
    "size_bytes": 88392,
    "sha256": "25cb5c57110bc3a3736bc8ea2506a8488e9e2d977e09921dddae18bf9a078e86",
    "ports": [
      {
        "name": "cseal_in",
        "origin_mm": [
          -13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      },
      {
        "name": "cseal_out",
        "origin_mm": [
          13.2,
          0.0,
          0.0
        ],
        "axis": [
          0.0,
          0.0,
          -1.0
        ],
        "od_mm": 6.4
      }
    ],
    "bolt_z_mm": 15.36,
    "bolt_offsets_xy": [
      [
        -17.5,
        -13.0
      ],
      [
        -17.5,
        13.0
      ],
      [
        17.5,
        -13.0
      ],
      [
        17.5,
        13.0
      ]
    ],
    "straddle_span": "standard_2block"
  }
]

export function querySemiF78IgsCatalog(filters: {
  igs_size?: '1.125' | '1.500'
  kind?: 'block' | 'component'
  search?: string
} = {}) {
  const q = (filters.search ?? '').trim().toLowerCase()
  const matched = SEMI_F78_IGS_PARTS.filter((p) => {
    if (filters.igs_size && p.igs_size !== filters.igs_size) return false
    if (filters.kind && p.kind !== filters.kind) return false
    if (q) {
      const hay = `${p.partNumber} ${p.partName} ${p.category}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  return {
    offline_only: true,
    license: 'MIT',
    repository: 'https://github.com/mst-sg/semi-f78-igs-step-library',
    release_zip_url: 'https://github.com/mst-sg/semi-f78-igs-step-library/releases/tag/v1.0.0',
    live_pid_to_3d_studio: 'https://app.mst-us.ai/pid-to-3d',
    total_catalog_parts: SEMI_F78_IGS_PARTS.length,
    matched_count: matched.length,
    parts: matched
  }
}
