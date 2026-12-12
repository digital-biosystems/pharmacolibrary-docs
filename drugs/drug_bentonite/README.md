<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bentonite&quot;}]"></div>

# Bentonite

- **generic name:** Bentonite
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11306](https://go.drugbank.com/drugs/DB11306) · **PubChem:** none
- **groups:** approved, withdrawn

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Bentonite">Wikipedia</a></small></p>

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
| 2026-12-11 23:53 | 6:19 | 0/0/0 | 0/0/0 | 0/0/0 | 220,060/7,229 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 62 matched, 49 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Choudhary_2006.pdf` | Choudhary G et al., Development of controlled release formu…, Journal of agricultural and… (2006) | pd | 4 | [10.1021/jf060153r](https://doi.org/10.1021/jf060153r) | [16787021](https://www.ncbi.nlm.nih.gov/pubmed/16787021) | metadata signals extractable PD data (EC50) |
| `Nováková_1974.pdf` | Nováková J, Comparison of kaolinite and bentonite i…, Zentralblatt fur Bakteriolo… (1974) | pd | 4 | [10.1016/s0044-4057(74)80004-3](https://doi.org/10.1016/s0044-4057(74)80004-3) | [4480487](https://www.ncbi.nlm.nih.gov/pubmed/4480487) | metadata signals extractable PD data (concentrationeffect) |
| `Zhang_2025.pdf` | Zhang Y et al., Lignin-containing cellulose nanofibers…, International journal of bi… (2025) | pd | 4 | [10.1016/j.ijbiomac.2025.147828](https://doi.org/10.1016/j.ijbiomac.2025.147828) | [40997981](https://www.ncbi.nlm.nih.gov/pubmed/40997981) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-11 23:53 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abukhadra_2019 | irrelevant | 0 | 0 | The study reports on in-vitro drug release and adsorption thermodynamics for a drug carrier system, not in-vivo population pharmacokinetic parameters (CL, V, etc.) for bentonite as a subject drug. |
| popPK | Adoley_2026 | irrelevant | 0 | 0 | Bentonite is used as an excipient/absorbent in the formulation of plant extracts, not as the subject drug for pharmacokinetic evaluation. |
| popPK | Bao_2020 | irrelevant | 0 | 0 | This is a materials science and environmental chemistry study regarding wastewater treatment using bentonite as a catalyst support, not a pharmacokinetic study. |
| popPK | Baquero_2022 | irrelevant | 0 | 0 | The paper is a review on the environmental degradation of antibiotics and does not report pharmacokinetic parameters for bentonite. |
| popPK | Bowman_2011 | irrelevant | 0 | 0 | The study investigates the in-vitro cytotoxicity of bentonite on cell lines, not its pharmacokinetic disposition parameters. |
| popPK | Brinkmann_2025 | irrelevant | 0 | 0 | The study investigates the toxicological effects of bentonite nanocarriers loaded with eugenol on Daphnia magna, not the pharmacokinetic parameters of bentonite itself. |
| popPK | Choudhary_2006 | irrelevant | 0 | 0 | The paper studies the release kinetics of the insecticide carbofuran from formulations containing bentonite, rather than the pharmacokinetics of bentonite itself in a biological subject. |
| popPK | Cometa_2023 | irrelevant | 0 | 0 | The paper describes the formulation of a Boswellia serrata extract with layered double hydroxide and its in vitro bioactivity; it does not study bentonite pharmacokinetics or report any PK parameters for bentonite. |
| popPK | Connolly_2019 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity assessment and does not report pharmacokinetic parameters for bentonite. |
| popPK | Dasta_1978 | irrelevant | 0 | 0 | The paper is a review of paraquat poisoning where bentonite is only mentioned as an adsorbent for gastric lavage, not as the subject drug for PK analysis. |
| popPK | Flores-Guzmán_2019 | irrelevant | 0 | 0 | The study is an in-vitro investigation of the anti-proliferative and cytotoxic effects of a chemical compound in cell lines, not a pharmacokinetic study of bentonite. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| popPK | Ghariani_2025 | irrelevant | 0 | 0 | The study assesses the toxicological effects of silver-modified bentonite on microalgae, focusing on cell growth and gene expression rather than pharmacokinetic parameters for the drug bentonite. |
| popPK | Ghiasi_2020 | irrelevant | 0 | 0 | The study examines the transport of chromium in porous media with bentonite particles, which is a geochemical/environmental study, not a pharmacokinetic study. |
| popPK | Ghorbani-Nejad_2025 | irrelevant | 0 | 0 | The study focuses on the toxicity and detoxification mechanisms of bentonite-functionalized compounds, not on the pharmacokinetic parameters (clearance, volume, half-life) of bentonite as a subject drug. |
| popPK | Giese_1989 | irrelevant | 0 | 0 | The paper is a review of countermeasures for radiocesium reduction in animal feed and does not report pharmacokinetic parameters for the drug bentonite. |
| popPK | Gordon_2015 | irrelevant | 0 | 0 | The paper is an ecological exposure-response study on kaolin clay for aquatic organisms, not a pharmacokinetic study of bentonite. |
| popPK | Heydarian_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of digoxin in the presence of montmorillonite (a form of bentonite) as an adsorbent, rather than the PK of bentonite itself. |
| popPK | Jiménez-Juárez_2020 | irrelevant | 0 | 0 | The paper describes the synthesis and antimycobacterial activity of benzimidazoles, using bentonite clay only as a heterogeneous catalyst in the synthesis process, not as the subject drug. |
| popPK | Jung_2010 | irrelevant | 0 | 0 | The study investigates immune enhancement and viral clearance effects of aluminosilicate in mice and pigs, reporting no pharmacokinetic parameters for bentonite. |
| popPK | Jung_2020 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of the active drug vactosertib, where bentonite is used only as an excipient/formulation vehicle, not as the subject drug. |
| popPK | Järnegren_2020 | irrelevant | 0 | 0 | The study is an ecotoxicology assessment of coral larvae exposure to bentonite, not a pharmacokinetic study of bentonite as a drug. |
| popPK | Khatoon_2018 | irrelevant | 0 | 0 | The study is an immunological/toxicology trial in broiler chicks assessing the protective effects of bentonite against mycotoxin-induced immunosuppression, reporting no pharmacokinetic parameters (CL, V, etc.) for bentonite. |
| popPK | Lee_2015 | irrelevant | 0 | 0 | The study investigates the immunomodulatory and antimicrobial effects of bentonite in pigs infected with Salmonella, not the pharmacokinetic disposition of bentonite. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper describes bentonite as a clay mineral subject to inhibition by a polymer in drilling fluids, not as a drug subject to pharmacokinetic study. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review on natural polysaccharide hydrogels for colorectal cancer and does not report pharmacokinetic parameters for bentonite. |
| popPK | Lin_2023 | irrelevant | 0 | 0 | The study concerns environmental sediment remediation and heavy metal migration using bentonite as a capping agent, not pharmacokinetics. |
| PGx | Malicka_2026 | not_relevant | 0 | 0 | The paper concerns the ecological impact of dark septate endophytes on plants in a PAH-contaminated environment using bentonite as a soil component, containing no pharmacogenomic analysis of human PK or PD parameters. |
| popPK | Mohamadi_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for trigonelline, using bentonite only as a component of the extraction method (magnetic solid-phase extraction), not as the drug being dosed. |
| popPK | Nováková_1974 | irrelevant | 0 | 0 | no_text gate: only 81 chars of text extracted (&lt; 400) |
| popPK | Oehlsen_2022 | irrelevant | 0 | 0 | The paper is a review of ferrofluid synthesis and applications, unrelated to the pharmacokinetics of bentonite. |
| popPK | Oh_2013 | irrelevant | 0 | 0 | The study investigates aripiprazole as the subject drug, using montmorillonite (a form of bentonite) solely as a delivery vehicle/carrier, not as the pharmacokinetic subject. |
| popPK | Rana_2026 | irrelevant | 0 | 0 | The study focuses on bacteriophage therapy and toxin adsorption mechanisms in a murine model, not the pharmacokinetic disposition (CL, V, t1/2) of bentonite as a drug. |
| popPK | Rudayni_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro biological activity (antioxidant/antidiabetic) of a bentonite composite, containing no pharmacokinetic studies or parameters for bentonite as a drug. |
| popPK | Ungváry_1983 | irrelevant | 1 | 0 | The study is a qualitative histopathological analysis using electron microscopy and X-ray microanalysis, reporting no quantitative pharmacokinetic parameters (e.g., clearance rate, half-life, or volume of distribution). |
| popPK | Wei_2021 | irrelevant | 0 | 0 | The paper is a review of acyclovir, which is a completely different drug from bentonite, and contains no pharmacokinetic data for the target subject. |
| popPK | Yu_2023 | irrelevant | 0 | 0 | The paper describes a cosmetic hydrogel formulation using bentonite as a structural component, not a pharmacokinetic study of bentonite. |
| popPK | Zhang_2010 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and oxidative stress assay, not a pharmacokinetic study, and reports no disposition parameters like clearance or volume. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | This is a materials science paper regarding drilling fluid formulations and does not contain any pharmacokinetic data for bentonite. |
| popPK | Zilly_1977 | irrelevant | 0 | 0 | Bentonite is mentioned only as an excipient causing adsorption of rifampicin, not as the subject drug for PK parameter estimation. |
| popPK | van_2025 | irrelevant | 0 | 0 | The paper investigates the toxicity of pesticides (carbendazim and imidacloprid) to earthworms in soils containing bentonite clay as a substrate, not the pharmacokinetics of bentonite. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbentonite%5D&amp;body=Drug%3A%20bentonite%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bentonite%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
