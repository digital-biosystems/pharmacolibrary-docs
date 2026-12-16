<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Incomplete Freund&#x27;s adjuvant&quot;}]"></div>

# Incomplete Freund's adjuvant

- **generic name:** Incomplete Freund's adjuvant
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17475](https://go.drugbank.com/drugs/DB17475) · **PubChem:** none

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 16:56 | 4:02 | 0/0/0 | 0/0/0 | 0/0/0 | 116,418/5,805 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 34 matched, 32 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kimura_2017.pdf` | Kimura T et al., Atheroprotective vaccination with MHC-I…, American journal of physiol… (2017) | pd | 4 | [10.1152/ajpheart.00798.2016](https://doi.org/10.1152/ajpheart.00798.2016) | [28087520](https://www.ncbi.nlm.nih.gov/pubmed/28087520) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 16:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alexander_2003 | irrelevant | 0 | 0 | The paper describes an immunological study using incomplete Freund's adjuvant as an immunization vehicle, not a pharmacokinetic study measuring disposition parameters of the adjuvant. |
| popPK | Anderson_1996 | irrelevant | 0 | 0 | The paper is an immunology/infectious disease study in heifers focusing on immune response to Tritrichomonas foetus, not the pharmacokinetics of the adjuvant. |
| popPK | Avrilionis_1991 | irrelevant | 0 | 0 | The paper is an immunological study of EAE suppression in guinea pigs where incomplete Freund's adjuvant is only mentioned as a component of the induction protocol (Complete Freund's Adjuvant) or a control, not as the subject drug for PK analysis. |
| popPK | BonDurant_1993 | irrelevant | 0 | 0 | This is an immunology study focusing on vaccination efficacy against a parasite in cows, not a pharmacokinetic study of the adjuvant. |
| popPK | Earp_2008 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dexamethasone, not incomplete Freund's adjuvant, which was used only to induce arthritis in the rat model. |
| popPK | Englisch_2024 | irrelevant | 0 | 0 | The paper describes a clinical trial for a peptide vaccine and does not report any pharmacokinetic parameters for incomplete_freunds_adjuvant. |
| popPK | Fransen_2014 | irrelevant | 0 | 0 | The paper studies anti-CD40 antibody immunotherapy and adjuvant delivery systems, not the pharmacokinetics of incomplete_freunds_adjuvant. |
| PGx | Jiang_2022 | not_relevant | 0 | 0 | The study focuses on factors influencing the clinical efficacy of cancer vaccines and adjuvants, but does not report specific pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of 'incomplete_freunds_adjuvant'. |
| popPK | Johansen_1994 | irrelevant | 0 | 0 | The study is an immunological investigation of P. aeruginosa vaccines in rats where incomplete Freund's adjuvant is used only as a control agent, with no pharmacokinetic parameters reported. |
| popPK | Kimura_2017 | irrelevant | 0 | 0 | The paper studies the immunological mechanism of atheroprotective vaccination in mice, where incomplete Freund's adjuvant is merely an excipient/administration agent, not a pharmacokinetic subject. |
| popPK | Kyd_1994 | irrelevant | 0 | 0 | The paper is an immunological study focusing on protein purification and immune responses in rats, where incomplete Freund's adjuvant is used as a vehicle for immunization, not as the subject drug for pharmacokinetic analysis. |
| popPK | Lanier_1999 | irrelevant | 0 | 0 | The study is an immunological vaccine trial in mice comparing adjuvant formulations and reports immune responses, not pharmacokinetic parameters for incomplete Freund's adjuvant. |
| popPK | Løvik_1984 | irrelevant | 0 | 0 | The paper is an immunology study focusing on delayed-type hypersensitivity reactions and does not report any pharmacokinetic parameters for incomplete Freund's adjuvant. |
| popPK | Maleskic_2026 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of NSAIDs in an arthritis model where incomplete Freund's adjuvant is used as an adjuvant agent, not as the subject drug for PK characterization. |
| popPK | Meneveau_2021 | irrelevant | 0 | 0 | The paper reports immunogenicity and survival outcomes for a melanoma vaccine using Incomplete Freund's Adjuvant (IFA) as a comparator/experimental adjuvant, and contains no pharmacokinetic parameters (CL, V, t1/2) for IFA. |
| popPK | Mokhtarian_2012 | irrelevant | 0 | 0 | The paper describes an immunological study on remyelination in EAE mice where incomplete Freund's adjuvant is used as a vehicle/comparator for peptide delivery, not as the subject of pharmacokinetic analysis. |
| popPK | Mokotedi_2019 | irrelevant | 0 | 0 | The study uses incomplete Freund's adjuvant as an immunological trigger for an arthritis model, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ní_2013 | irrelevant | 0 | 0 | The study focuses on endoplasmic reticulum stress markers (Calreticulin) in demyelination models; incomplete Freund's adjuvant is used only as an immunological control/comparator, not as the subject of a pharmacokinetic analysis. |
| popPK | Partidos_1996 | irrelevant | 0 | 0 | The paper is an immunology study evaluating immune responses (CTL) and uses Incomplete Freund's Adjuvant only as a comparator vehicle, with no pharmacokinetic data for the adjuvant itself. |
| popPK | Pietersz_1998 | irrelevant | 0 | 0 | The study is an immunological investigation of an adjuvant's effect on immune response, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Rodríguez-Álvarez_2017 | irrelevant | 0 | 0 | The paper describes the production and characterization of recombinant IL-15 and its use in an adjuvant/vaccine context, not the pharmacokinetics of Incomplete Freund's Adjuvant. |
| popPK | Rozi_2025 | irrelevant | 0 | 0 | The study focuses on vaccine immunogenicity and survival rates, containing no pharmacokinetic data for the adjuvant or any other drug. |
| popPK | Sanderson_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the anti-CTLA-4 antibody MDX-010, not the incomplete Freund's adjuvant (Montanide ISA 51 is used only as a co-administered vehicle/adjuvant for peptides). |
| popPK | Shi_2022 | irrelevant | 0 | 0 | The paper is a network pharmacology and mechanistic study of a traditional Chinese medicine decoction, where incomplete Freund's adjuvant is used only as an immunological adjuvant to induce a disease model, not as the subject drug for PK analysis. |
| popPK | Shinomiya_1986 | irrelevant | 0 | 0 | The paper is an immunological study using incomplete Freund's adjuvant (IFA) as a tool to induce delayed-type hypersensitivity in mice, not a pharmacokinetic study of IFA as a drug. |
| popPK | Tumpey_2001 | irrelevant | 0 | 0 | The study focuses on immunology and vaccine efficacy (heterosubtypic immunity) in mice, not the pharmacokinetics or disposition parameters of incomplete Freund's adjuvant. |
| popPK | Ugamraj_2022 | irrelevant | 0 | 0 | The paper describes the mechanism and in vitro activity of TNB-738, a CD38 inhibiting antibody, and does not report pharmacokinetic parameters for incomplete Freund's adjuvant. |
| popPK | Yamamoto_1984 | irrelevant | 0 | 0 | Incomplete Freund's adjuvant is used only as an immunization aid; the study measures salicylic acid absorption and intestinal blood flow, not PK parameters of the adjuvant itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bincomplete_freunds_adjuvant%5D&amp;body=Drug%3A%20incomplete_freunds_adjuvant%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_incomplete_freunds_adjuvant%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
