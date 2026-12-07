const resiOfficeName = 'RESI offices';

const officeStreetAddress = /\b145(?:\s|\+|%20)+broadway\b/i;
const officeBuildingName = /\bakama?i\s+building\b/i;
const officeName = /^resi(?:\s+(?:offices?|headquarters|hq)\b|[\s.,]*$)/i;
const seminarLocation = /<p class="location">([\s\S]*?)<\/p>/g;
const zoomHref = /^(?:(?:https?:)?\/\/(?:(?:[\w-]+\.)*zoom\.us|(?:[\w-]+\.)*zoomgov\.com)(?:[/?#]|$)|(?:(?:https?:)?\/\/resi\.org)?\/seminar-zoom(?:[/?#]|$))/i;
const zoomUrl = /(?:(?:https?:)?\/\/)(?:(?:[\w-]+\.)*zoom\.us|(?:[\w-]+\.)*zoomgov\.com|resi\.org\/seminar-zoom)(?=[/?#\s<>"']|$)(?:[/?#][^\s<>"']*)?/gi;
const zoomLabel = /^(?:(?:join(?: us)? (?:on|via|by) )?(?:zoom(?: meeting)?(?: link)?|online(?: attendance)?)(?:[\s:.·—-]*)?)?$/i;

function htmlText(html: string): string {
  return html
    .replace(/<br\s*\/?>|<\/(?:p|h[1-6]|summary|li)>/gi, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&(?:nbsp|#160|#xa0);/gi, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function isResiOffice(location: string): boolean {
  const text = htmlText(location);
  return officeStreetAddress.test(text) || officeBuildingName.test(text) || officeName.test(text);
}

function removeZoomLinks(html: string): string {
  const remove = (content: string) => content
    .replace(/<a\b[^>]*?\shref\s*=\s*["']([^"']+)["'][^>]*>[\s\S]*?<\/a>/gi,
      (link, href: string) => zoomHref.test(href.trim()) ? '' : link)
    .replace(zoomUrl, '');

  return remove(html.replace(/<p\b([^>]*)>([\s\S]*?)<\/p>/gi, (paragraph, attributes: string, content: string) => {
    const cleaned = remove(content);
    if (cleaned === content) return paragraph;
    const lines = cleaned.split(/<br\s*\/?>/gi).filter(line => !zoomLabel.test(htmlText(line)));
    if (lines.length) return `<p${attributes}>${lines.join('<br />').trim()}</p>`;
    return attributes.trim() === 'class="location"' ? '<p class="location">Online</p>' : '';
  }));
}

type SeminarRecord = { id: string; html: string; text: string };

export function normalizeSeminarListing<T extends SeminarRecord>(talk: T, signupHref: string): T {
  let office = false;
  const html = removeZoomLinks(talk.html.replace(seminarLocation, (paragraph, location: string) => {
    if (!isResiOffice(location)) return paragraph;
    office = true;
    return `<p class="location">${resiOfficeName}<br />
      <em class="access-note">Please join the <a href="${signupHref}" target="_blank" rel="noopener noreferrer">seminar mailing list</a> for building access.<br /><a href="mailto:rachel@resi.org">Contact us</a> with questions.</em></p>`;
  }));
  // Index normalized logistics from the public card instead of a second,
  // hand-entered copy of the venue or Zoom link.
  const text = office || html !== talk.html || talk.text.replace(zoomUrl, '') !== talk.text
    ? htmlText(html)
    : talk.text;
  if ([html, htmlText(html), text].some(value => officeStreetAddress.test(value))) {
    throw new Error(`Seminar ${talk.id}: put the RESI office venue in its location paragraph and remove the street address from other public fields.`);
  }
  return html !== talk.html || text !== talk.text ? { ...talk, html, text } : talk;
}
