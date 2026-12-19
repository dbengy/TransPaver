/**
 * ===================================================================
 *  PERSONAL DETAILS  —  edit this file to update the whole site.
 *  Anything marked  TODO  is a placeholder for you to replace.
 * ===================================================================
 */

// Prefix for files in /public so they work on GitHub Pages (base path aware)
const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const profile = {
  name: 'Benjamin Dagbey',
  initials: 'BD',

  headline: 'Civil Engineering researcher advancing sustainable pavement materials and transport systems',

  role: 'MPhil, Transport Systems',
  institution: 'The Regional Transport Research and Education Centre Kumasi (TRECK),',
  location: 'KNUST, Ghana',

  // Short bio shown in the hero. Keep it factual: edit freely.
  bio: [
    'I am a Civil Engineering researcher pursuing an MPhil in Transport Systems at The Transport Research and Education Centre,Kumasi (TRECK), Kwame Nkrumah University of Science and Technology (KNUST).',
    'My thesis characterises heavy metals in Ghanaian bivalve shell ash and examines their leachability in cold mix asphalt mixtures.',
    'I am keen to collaborate on research in sustainable infrastructure and road safety, and to pursue further doctoral study.',
  ],

  interests: [
    'Pavement Material Characterization and Modeling',
    'Transport Systems',
    'Sustainable Infrastructure',
 
  ],

    // --- Header banner (typed words after "My work involves:") ---------
  headerWords: ['Geometric Road Design', 'Machine Learning for Pavement Analysis', 'Asphalt Materials Research'],
  headerIntro:
    'I specialise in pavement engineering, transport systems and asphalt materials research.',

  // --- Files (put them in /public, see README) ---------------------
  // Profile photo: save your picture as  public/images/profile.jpg
  // If the file is missing, a monogram is shown instead.
  photo: asset('/images/profile.jpg'),
  // CV: replace  public/cv/Benjamin-Dagbey-CV.pdf  with your real CV
  // (keep the same file name, or change it here).
  cv: asset('cv/Benjamin-Dagbey-CV.pdf'),

  // --- Contact -------------------------------------------------------
  email: 'bedagbey@gmail.com', 
  linkedin: 'https://www.linkedin.com/in/bdagbey', 
  github: 'https://github.com/dbengy',

  /**
   * Contact form delivery.
   *  - formEndpoint = ''  → the form validates, then opens the visitor's
   *    email app with the message pre-filled (works with no backend, and the
   *    page says so honestly).
   *  - formEndpoint = 'https://formspree.io/f/xxxxxxx' → messages are sent
   *    through Formspree (free tier available). See README → "Contact form".
   */
  formEndpoint: '',
}
