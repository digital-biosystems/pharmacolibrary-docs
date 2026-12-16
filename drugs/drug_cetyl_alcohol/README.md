<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cetyl alcohol&quot;}]"></div>

# Cetyl alcohol

- **generic name:** Cetyl alcohol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09494](https://go.drugbank.com/drugs/DB09494) · **PubChem:** [CID 2682](https://pubchem.ncbi.nlm.nih.gov/compound/2682)
- **molar mass:** 242.4406 g/mol (C16H34O) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Cetyl_alcohol">Wikipedia</a></small></p>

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
| 2026-12-12 01:45 | 2:55 | 0/0/0 | 0/0/0 | 0/0/0 | 97,011/3,392 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 32 matched, 22 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Qureshi_2017.pdf` | Qureshi OS et al., Sustained release docetaxel-incorporate…, Journal of microencapsulati… (2017) | pd | 5 | [10.1080/02652048.2017.1337247](https://doi.org/10.1080/02652048.2017.1337247) | [28557649](https://www.ncbi.nlm.nih.gov/pubmed/28557649) | metadata signals extractable PD data (IC50) |
| `Pinto_2025.pdf` | Pinto MB et al., Propolis-Loaded Niosomes for Dermopharm…, ACS pharmacology & translat… (2025) | pd | 4 | [10.1021/acsptsci.5c00253](https://doi.org/10.1021/acsptsci.5c00253) | [40672672](https://www.ncbi.nlm.nih.gov/pubmed/40672672) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 01:45 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Carvalho_2010 | irrelevant | 0 | 0 | The study focuses on the in vitro release of zidovudine from a formulation containing cetyl alcohol, which is a component of the carrier system rather than the subject drug for PK analysis. |
| popPK | Dastidar_2019 | irrelevant | 1 | 0 | Cetyl alcohol is used as the material for the nanoparticle shell to deliver paclitaxel, not as the subject drug for PK characterization, and no specific PK parameters for cetyl alcohol are reported. |
| popPK | Dechant_1991 | irrelevant | 0 | 0 | The paper is a review of colfosceril palmitate's therapeutic efficacy in neonates, and cetyl alcohol is mentioned only as a minor excipient in the formulation, with no pharmacokinetic data provided. |
| popPK | Gayathiri_2024 | irrelevant | 2 | 0 | The paper focuses on 1-hexadecanol (cetyl alcohol) in a network pharmacology and molecular docking context, providing only qualitative descriptors (e.g., CYP inhibition status) and docking energies, not quantitative population PK parameters like CL or V. |
| popPK | Gil_2008 | irrelevant | 0 | 0 | Cetyl alcohol is only listed as an excipient in compatibility testing for a dextran tablet study; no pharmacokinetic parameters are reported for it. |
| popPK | Ishii_2012 | irrelevant | 0 | 0 | The paper describes an in vitro mechanistic study of UGT inhibition by ATP and cetyl alcohol derivatives (Brij-58), not the pharmacokinetics of cetyl alcohol. |
| popPK | Kim_1994 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug RK-28 in rats, not cetyl alcohol. |
| popPK | Kim_1994_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the radiosensitizer RK-28, not cetyl alcohol (1-hexadecanol is mentioned only as a base ingredient in the suppository formulation). |
| popPK | Lax_2022 | irrelevant | 0 | 0 | The paper is a systematic review on the clinical effectiveness of topical corticosteroids for eczema and does not contain pharmacokinetic data for cetyl alcohol. |
| popPK | McDonough_1990 | irrelevant | 0 | 0 | The paper describes the sex pheromone of a moth species and contains no pharmacokinetic data for cetyl alcohol. |
| popPK | Nawale_2017 | irrelevant | 0 | 0 | The paper describes the anti-proliferative mechanism of cetyl alcohol derived sophorolipids in cancer cells and does not report any pharmacokinetic parameters for cetyl alcohol. |
| popPK | Nordéus_2014 | irrelevant | 0 | 0 | The paper is a behavioral/olfactometer study on face flies and bovine urine, not a pharmacokinetic study of cetyl alcohol. |
| popPK | Omran_2020 | irrelevant | 0 | 0 | The paper investigates the antimicrobial activity of Triphala extract and formulations, where cetyl alcohol is merely an excipient in the cream formulation, and no pharmacokinetic data are reported. |
| popPK | Pinto_2025 | irrelevant | 0 | 0 | The paper studies propolis-loaded niosomes where cetyl alcohol is used only as a formulation excipient, with no pharmacokinetic data for cetyl alcohol itself. |
| popPK | Qin_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pregabalin, where cetyl alcohol is used only as an excipient for buoyancy, and no PK parameters for cetyl alcohol are reported. |
| popPK | Qureshi_2017 | irrelevant | 0 | 0 | no_text gate: only 130 chars of text extracted (&lt; 400) |
| popPK | Rouaz_2021 | irrelevant | 0 | 0 | The paper is a review on excipients in the pediatric population and does not report pharmacokinetic parameters for cetyl alcohol. |
| popPK | Sachs_1999 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tyloxapol, not cetyl alcohol, which is used only as a co-administered component to test protection against lung injury. |
| popPK | Yehia_2018 | irrelevant | 0 | 0 | Cetyl alcohol is used as a formulation excipient (lipid) for lornoxicam, not as the subject drug for pharmacokinetic evaluation. |
| popPK | de_2019 | irrelevant | 0 | 0 | The paper is a formulation study where cetyl alcohol is an excipient, and no pharmacokinetic parameters are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcetyl_alcohol%5D&amp;body=Drug%3A%20cetyl_alcohol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cetyl_alcohol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
