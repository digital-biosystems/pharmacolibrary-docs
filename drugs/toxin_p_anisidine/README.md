<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;p-Anisidine&quot;}]"></div>

# p-Anisidine

- **generic name:** p-Anisidine
- **T3DB:** [T3D4986](http://www.t3db.ca/toxins/T3D4986) · **PubChem:** [CID 7732](https://pubchem.ncbi.nlm.nih.gov/compound/7732)

## About

p-Anisidine is a polyphenol compound found in foods of plant origin. p-Anisidine belongs to the family of Anisoles. These are organic compounds contaiing a methoxybenzene or a derivative thereof.

- **Category:** Natural Toxin, Food Toxin, Plant Toxin
- **Route of exposure:** oral ingestion, inhalation or skin contact
- **Mechanism of toxicity:** p-Anisidine reacts with secondary oxidation products such as aldehydes and ketones in fats and oils. (Wikipedia)
- **Health effects:** P-Anisidine is the most toxic of the three isomers of anisidine and causes blood damage upon oral ingestion, inhalation or skin contact. If heated strongly, it may release very toxic fumes of nitrogen oxides. (Wikipedia)
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4986">T3DB T3D4986</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 104-94-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:163384">ChEBI 163384</a></small></p>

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
| 2026-12-05 22:32 | 2:02 | 0/0/0 | 0/0/0 | 0/0/0 | 70,230/1,889 | ollama / glm-5.3-flash | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Tsirka_2014.pdf` | Tsirka T et al., Polymorphism p.Val231Ile alters substra…, Gene (2014) | pgx | 5 | [10.1016/j.gene.2013.11.085](https://doi.org/10.1016/j.gene.2013.11.085) | [24333853](https://www.ncbi.nlm.nih.gov/pubmed/24333853) | metadata signals extractable PGX data (NAT2) |

<sub>queue written 2026-12-05 22:32 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chuang_2018 | irrelevant | 0 | 0 | p-Anisidine appears only as an analytical reagent (p-anisidine value assay for oil oxidation); no kinetic parameters of p-anisidine are reported. |
| popPK | Delfanian_2018 | irrelevant | 0 | 0 | p-Anisidine appears only as the analytical "p-anisidine value" (oxidation index) in oil, not as a study substance with any kinetic parameters. |
| popPK | Stryjecka_2019 | irrelevant | 0 | 0 | p-anisidine appears only as an analytical reagent (0.25% solution used in the p-anisidine value assay for oil oxidation); no toxicokinetic parameters for p-anisidine are reported. |
| popPK | Tian_2020 | irrelevant | 0 | 0 | p-Anisidine appears only as an analytical reagent for measuring p-anisidine value (oil oxidation index) in a food chemistry study of retinyl palmitate photostability; no toxicokinetic parameters for p-anisidine exist. |
| PGx | Tsirka_2014 | not_relevant | 6 | 3 | Reports altered substrate affinity (enzyme kinetics) of NAT2 variants toward substrates, not a pharmacokinetic/pharmacodynamic parameter of p-anisidine in vivo, and no fitted effect sizes available here. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bp_anisidine%5D&amp;body=Drug%3A%20p_anisidine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_p_anisidine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
