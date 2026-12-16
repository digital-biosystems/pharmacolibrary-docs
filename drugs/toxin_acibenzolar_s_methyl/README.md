<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Acibenzolar-S-Methyl&quot;}]"></div>

# Acibenzolar-S-Methyl

- **generic name:** Acibenzolar-S-Methyl
- **T3DB:** [T3D3789](http://www.t3db.ca/toxins/T3D3789) · **PubChem:** [CID 86412](https://pubchem.ncbi.nlm.nih.gov/compound/86412)

## About

Acibenzolar-S-methyl is a fungicide that works by activating a plant's own defense system by increasing the transcription of W-box controlled genes such as CAD1, NPR1 and PR2. It is a methyl derivative of acibenzolar.

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3789">T3DB T3D3789</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 135158-54-2 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:73178">ChEBI 73178</a></small></p>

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
| 2026-12-06 03:51 | 6:47 | 0/0/0 | 0/0/0 | 0/0/0 | 203,467/5,994 | einfracz / qwen3.8-27b | 12 | 1/11 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 29 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cao_2022.pdf` | Cao J et al., Impacts of the differences in PM2.5 air…, Chemosphere (2022) | pd | 5 | [10.1016/j.chemosphere.2022.134179](https://doi.org/10.1016/j.chemosphere.2022.134179) | [35247451](https://www.ncbi.nlm.nih.gov/pubmed/35247451) | metadata signals extractable PD data (exposure-response) |
| `Chen_2017.pdf` | Chen L et al., Quantifying public health benefits of e…, Journal of environmental sc… (2017) | pd | 5 | [10.1016/j.jes.2016.11.014](https://doi.org/10.1016/j.jes.2016.11.014) | [28647254](https://www.ncbi.nlm.nih.gov/pubmed/28647254) | metadata signals extractable PD data (exposure-response) |
| `Zhao_2022.pdf` | Zhao N et al., The efforts of China to combat air poll…, The Science of the total en… (2022) | pd | 5 | [10.1016/j.scitotenv.2022.158437](https://doi.org/10.1016/j.scitotenv.2022.158437) | [36057303](https://www.ncbi.nlm.nih.gov/pubmed/36057303) | metadata signals extractable PD data (exposure-response) |

<sub>queue written 2026-12-06 03:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | AlFadhli_2013 | not_relevant | 0 | 0 | The paper does not mention or study acibenzolar_s_methyl. |
| popPK | Asimakopoulos_2013 | irrelevant | 0 | 0 | The paper reports urinary concentrations of benzotriazoles and benzothiazoles in human populations, not toxicokinetic parameters for acibenzolar-s-methyl. |
| PGx | Barilli_2012 | not_relevant | 0 | 0 | The paper studies plant proteomics and resistance to rust infection, unrelated to the human pharmacogenomics of acibenzolar-S-methyl. |
| popPK | Cao_2022 | irrelevant | 0 | 0 | no_text gate: only 146 chars of text extracted (&lt; 400) |
| popPK | Chen_2017 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| popPK | Djohan_2020 | irrelevant | 0 | 0 | The paper focuses on chlorobenzenes and does not contain any data or parameters for acibenzolar-s-methyl. |
| PGx | Dumitrascu_2019 | not_relevant | 0 | 0 | The paper focuses on statistical methodology for variance effects and does not discuss the drug acibenzolar s methyl or its pharmacokinetics/pharmacodynamics. |
| PGx | Geat_2025 | not_relevant | 0 | 0 | The paper studies acibenzolar-S-methyl as a plant elicitor against fungal/bacterial pathogens, not its PK/PD in humans with genetic variants. |
| popPK | Gómez_2022 | irrelevant | 0 | 0 | The paper is a plant physiology study on elicitors, and acibenzolar-S-methyl is used only as a positive control for elicitation, not for toxicokinetic parameter extraction. |
| popPK | Jackson_2026 | relevant | 7 | 1 | The paper develops a PBPK model for acibenzolar_s_methyl, but the specific numeric parameter values are contained in Supplementary File S2 which is not included in the evidence. |
| popPK | Leonardi_2023 | irrelevant | 0 | 0 | The paper reports disease incidence and severity data for acibenzolar-S-methyl as a plant resistance inducer in citrus, containing no toxicokinetic parameters such as half-life or rate constants. |
| PGx | Micheva-Viteva_2020 | not_relevant | 0 | 0 | The paper discusses bacterial persistence genes in Burkholderia thailandensis and does not mention the drug acibenzolar_s_methyl or human pharmacogenomics. |
| PGx | Pagliarani_2020 | not_relevant | 0 | 0 | The paper reports on plant defense mechanisms in grapevines, not pharmacogenomic effects on drug parameters in humans or animals. |
| popPK | Pan_2023 | irrelevant | 0 | 0 | The paper is an epidemiological study on PM2.5 and aging that does not mention acibenzolar_s_methyl or provide toxicokinetic parameters for it. |
| popPK | Passaro_1998 | irrelevant | 0 | 0 | The paper reports on wound botulism associated with heroin use and does not mention acibenzolar S-methyl or contain any toxicokinetic parameters for it. |
| popPK | Que_2024 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Saitanis_2015 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Schaffrath_2000 | irrelevant | 0 | 0 | The paper studies a plant lipoxygenase gene in rice and does not report any toxicokinetic parameters for acibenzolar-s-methyl. |
| PGx | Spychalski_2022 | not_relevant | 0 | 0 | The paper studies the agronomic efficacy of a plant resistance inducer in zucchini crops and does not report human pharmacogenomics or PK/PD parameters. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The paper does not mention acibenzolar-s-methyl and focuses on other phenolic and heterocyclic compounds in human adipose tissue. |
| popPK | Wolf_1982 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of bovine testicular hyaluronidase, not acibenzolar-s-methyl. |
| PGx | Wurms_2025 | not_relevant | 0 | 0 | The study focuses on plant physiology and drought stress in apple rootstocks, which is unrelated to human pharmacogenomics or pharmacokinetics. |
| popPK | Xie_2022 | irrelevant | 0 | 0 | The paper studies the association between lipoprotein(a) and renal function in humans, and contains no data regarding acibenzolar-s-methyl. |
| PGx | Xu_2026 | not_relevant | 0 | 0 | The paper discusses growth traits in a fish species (Siniperca scherzeri) and does not mention acibenzolar S-methyl or any drug pharmacokinetics/pharmacodynamics. |
| popPK | Yanagida_2006 | irrelevant | 0 | 0 | The paper describes a method for predicting occupational exposure limits from LD50 data and does not report any toxicokinetic parameters for acibenzolar-s-methyl. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The paper is an epidemiological study on the spatiotemporal patterns of surface ozone (O3) pollution in China and its associated health risks, containing no information or kinetic parameters for the substance acibenzolar-s-methyl. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The paper focuses on the economic costs of PM2.5 exposure and contains no data on acibenzolar-s-methyl. |
| popPK | Zhao_2022 | irrelevant | 0 | 0 | no_text gate: only 209 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bacibenzolar_s_methyl%5D&amp;body=Drug%3A%20acibenzolar_s_methyl%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_acibenzolar_s_methyl%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
