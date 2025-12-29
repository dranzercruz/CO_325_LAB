import * as dmUtils from "./dm-utils";
declare var DM_PROPERTIES: any;

/* -------------------- Common Types -------------------- */

interface AuthorInfo {
    name: string;
    profile: string;
    type: string;
    id: string;
    email: string;
    profile_image: string;
    profile_url: string;
}

interface Publication {
    title: string;
    venue: string;
    year: string;
    abstract: string;
    authors: string[];
    author_info: AuthorInfo[];
    doi: string;
    is_dept_affiliated: boolean;
    preprint: string;
    pdf: string;
    presentation: string;
    project: string;
    codebase: string;
    researchgroups: string[];
    funding: string;
    tags: string[];
    api_url: string;
    edit_url: string;
}

/* -------------------- Input Root -------------------- */

interface Root {
    "Accelerated and High-Performance Computing (FPGA / GPU)": Publication[];
    "Computational BioEngineering": Publication[];
    "Computer Vision": Publication[];
    "ESCAL_ Computer Systems (Embedded Systems / Robotics )": Publication[];
    "Machine Learning and Data Mining": Publication[];
    "Nextgen Networks": Publication[];
    "Secure and Reliable Computing (Formal Verification / Cryptography / Blockchain)": Publication[];
    "Smart and Intelligent Systems (IoT / AI / Wearable Computing)": Publication[];
}

/* -------------------- Output Root -------------------- */

interface OutputRoot {
    response: string;
    metadata: {
        count: number;
    };
    data: Publication[];
}

/* -------------------- Mapper Function -------------------- */

export function mapFunction(input: Root): OutputRoot {
    const publications = input["Computer Vision"] ?? [];

    return {
        response: "success",
        metadata: {
            count: publications.length
        },
        data: publications
    };
}
