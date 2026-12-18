import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import AboutPage from '@/app/(public)/about/page';
import { APP_VERSION } from '@/lib/app-version';
import { ASM_MODEL_URL } from '@/lib/tier-selector/constants';

// ==========================================================================
// ABOUT-01: About page with all 7 content sections
// Content sourced verbatim from reference/app_statement.md
// ==========================================================================
describe('About Page (ABOUT-01)', () => {
  it('renders "What is the HEARTLAND Protocol?" section', () => {
    render(<AboutPage />);
    expect(
      screen.getByText('What is the HEARTLAND Protocol?'),
    ).toBeInTheDocument();
  });

  it('renders "What This App Does" section with the eight protocol modules', () => {
    render(<AboutPage />);
    expect(screen.getByText('What This App Does')).toBeInTheDocument();
    const modules = screen.getByTestId('about-modules');
    expect(modules.querySelectorAll('li')).toHaveLength(8);
    for (const title of ['Risk stratification', 'GDMT optimization', 'Telephone titration', 'Discharge transitions', 'Remote monitoring', 'Comorbidity care', 'Primary-care linkage', 'Implementation tier']) {
      expect(modules).toHaveTextContent(title);
    }
    expect(screen.getByText(/did not evaluate the HEARTLAND App/)).toBeInTheDocument();
  });

  it('renders "Who Is This For?" section with 5 audience types', () => {
    render(<AboutPage />);
    expect(screen.getByText('Who Is This For?')).toBeInTheDocument();
    expect(
      screen.getByText(/Primary care physicians/),
    ).toBeInTheDocument();
  });

  it('renders "Evidence Foundation" section with trial table', () => {
    render(<AboutPage />);
    expect(
      screen.getByText('Evidence Foundation'),
    ).toBeInTheDocument();
    const matches = screen.getAllByText(/Hozho Trial/);
    expect(matches.length).toBeGreaterThanOrEqual(1);
    // Trial findings are stated as published (H01 adjudication, 2026-09-16).
    expect(screen.getByText(/from 13\.1% to 66\.2%/)).toBeInTheDocument();
    expect(screen.getByText(/HR 0\.70, 0\.50–0\.96\), a secondary endpoint/)).toBeInTheDocument();
    expect(screen.getByText(/with more non-serious adverse events/)).toBeInTheDocument();
    expect(screen.queryByText(/53% GDMT increase/)).toBeNull();
  });

  it('explains regional transfer coverage and the scope of ASM participation', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { name: 'Coordination with regional specialists' })).toBeInTheDocument();
    expect(screen.getByText(/Confirm the accepting team for transfers and follow-up/)).toBeInTheDocument();
    const scope = screen.getByText(/mandatory for selected cardiologists/);
    expect(scope).toHaveTextContent(/does not enroll a hospital or primary care practice/);
    expect(screen.getByRole('link', { name: 'Check CMS participation criteria' })).toHaveAttribute('href', ASM_MODEL_URL);
    expect(screen.queryByText('Federal Alignment')).toBeNull();
  });

  it('distinguishes the public educational candidate from earlier archived editions', () => {
    render(<AboutPage />);
    const note = screen.getByText(/The public app /);
    expect(note).toHaveTextContent(APP_VERSION);
    expect(note).toHaveTextContent('v3.5.0-rc.1 toolkit candidate');
    expect(note).toHaveTextContent('Use fictional cases for these exercises. This release does not authorize patient care.');
    expect(note).toHaveTextContent('earlier editions of the toolkit and software');
    expect(screen.getByRole('link', { name: 'Cite the rehearsal materials on Zenodo' })).toHaveAttribute('href', 'https://doi.org/10.5281/zenodo.25370937');
    expect(screen.getByRole('link', { name: /toolkit candidate/ })).toHaveAttribute('href', '/resources/heartland-site-and-pilot.md');
  });

  it('renders "Open Access" section with Zenodo DOI link', () => {
    render(<AboutPage />);
    expect(screen.getByText('Open Access')).toBeInTheDocument();
    const zenodoLink = screen.getByText(/10\.5281\/zenodo\.23076249/);
    expect(zenodoLink).toBeInTheDocument();
    expect(zenodoLink.closest('a')).toHaveAttribute(
      'href',
      'https://doi.org/10.5281/zenodo.23076249',
    );
  });

  it('renders "Open Access" section with OSF DOI link', () => {
    render(<AboutPage />);
    const osfLink = screen.getByText(/10\.17605\/OSF\.IO\/YUSGH/);
    expect(osfLink).toBeInTheDocument();
    expect(osfLink.closest('a')).toHaveAttribute(
      'href',
      'https://doi.org/10.17605/OSF.IO/YUSGH',
    );
  });

  it('renders link to Cureus publication', () => {
    render(<AboutPage />);
    const matches = screen.getAllByText(/Cureus.*Springer Nature/);
    expect(matches.length).toBeGreaterThanOrEqual(1);
  });

  it('includes problem stat "86% of rural"', () => {
    render(<AboutPage />);
    expect(
      screen.getByText(/86% of rural/),
    ).toBeInTheDocument();
  });
});

// ==========================================================================
// ABOUT-02: Author contact information
// ==========================================================================
describe('About Page Author Contact (ABOUT-02)', () => {
  it('renders author name "Vicky Muller Ferreira, MD"', () => {
    render(<AboutPage />);
    expect(
      screen.getByText('Vicky Muller Ferreira, MD'),
    ).toBeInTheDocument();
  });

  it('renders ORCID link to 0009-0009-1099-5690', () => {
    render(<AboutPage />);
    const orcidLink = screen.getByText('0009-0009-1099-5690');
    expect(orcidLink).toBeInTheDocument();
    expect(orcidLink.closest('a')).toHaveAttribute(
      'href',
      'https://orcid.org/0009-0009-1099-5690',
    );
  });

  it('renders email vickymuller@heartlandprotocol.org', () => {
    render(<AboutPage />);
    const emailLink = screen.getByText('vickymuller@heartlandprotocol.org');
    expect(emailLink).toBeInTheDocument();
    expect(emailLink.closest('a')).toHaveAttribute(
      'href',
      'mailto:vickymuller@heartlandprotocol.org',
    );
  });
});
