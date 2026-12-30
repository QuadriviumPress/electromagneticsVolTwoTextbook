// site.js — site metadata for Nunjucks templates (title, description, repository URL).
import { book } from '@quadriviumpress/eleventy-tools/book.js';

export default {
  title: 'Electromagnetics Vol. 2',
  tagline: 'An Open Textbook (S.W. Ellingson)',
  description:
    'Electromagnetics Volume 2 by Steven W. Ellingson is an open textbook covering ' +
    'magnetostatics, wave propagation in general media, waveguides, transmission lines, ' +
    'optical fiber, radiation, and antennas.',
  keywords:
    'Electromagnetics, Physics, Engineering, Open Textbook, Transmission Lines, Electrostatics, Magnetostatics',
  themeColor: '#861F41',
  year: 2020,
  author: 'Steven W. Ellingson',
  url: book.origin,
  // Absolute URL of the canonical deployment (origin + path prefix, no trailing
  // slash). Used for absolute links and social metadata.
  baseUrl: book.baseUrl,
  // GitHub repository URL for footer links and metadata.
  repositoryUrl: book.repositoryUrl,
  // Print edition of record; the web edition mirrors its numbering.
  doi: 'https://doi.org/10.21061/electromagnetics-vol-2',
};
