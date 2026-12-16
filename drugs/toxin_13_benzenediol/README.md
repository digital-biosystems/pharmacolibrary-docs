<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;1,3-Benzenediol&quot;}]"></div>

# 1,3-Benzenediol

- **generic name:** 1,3-Benzenediol
- **T3DB:** [T3D4580](http://www.t3db.ca/toxins/T3D4580) · **PubChem:** [CID 5054](https://pubchem.ncbi.nlm.nih.gov/compound/5054)

## About

1,3-Benzenediol is found in alcoholic beverages. 1,3-Benzenediol is present in roasted barley, cane molasses, coffee, beer and wine. 1,3-Benzenediol is a flavouring ingredient1,3-Benzenediol belongs to the family of Resorcinols. These are compounds containing a resorcinol moiety, which is a benzene ring bearing two hydrocyl groups at positions 1 and 3.

- **Category:** Household Toxin, Industrial/Workplace Toxin, Plant Toxin, Food Toxin, Natural Toxin
- **Sources and uses:** 1,3-Benzenediol is found in alcoholic beverages.
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4580">T3DB T3D4580</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 108-46-3 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:27810">ChEBI 27810</a></small></p>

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
| 2026-12-06 07:11 | 8:56 | 0/0/0 | 0/0/0 | 0/0/0 | 129,317/16,161 | openai / gpt-6-luna | 7 | 3/4 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 24 matched, 24 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Eilstein_2020.pdf` | Eilstein J et al., Use of human liver and EpiSkin™ S9 subc…, Journal of applied toxicolo… (2020) | popPK | 8 | [10.1002/jat.3914](https://doi.org/10.1002/jat.3914) | [31912921](https://pubmed.ncbi.nlm.nih.gov/31912921) | Resorcinol is studied for metabolism, but no numeric kinetic values are included in the evidence. |
| `Merker_1982.pdf` | Merker PC et al., Pharmacokinetics of resorcinol in the r…, Research communications in… (1982) | popPK | 8 |  | [7163635](https://pubmed.ncbi.nlm.nih.gov/7163635) | The rat resorcinol pharmacokinetics are described, but no numeric kinetic values are present in the provided evidence. |

<sub>queue written 2026-12-06 07:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ali_2024 | irrelevant | 0 | 0 | 13-benzenediol (resorcinol) is only a synthesis reagent; the reported pharmacokinetics are for Amphotericin-B. |
| popPK | Argibay-Otero_2020 | irrelevant | 0 | 0 | The study reports qualitative biodistribution of technetium complexes, not kinetic parameters for 13_benzenediol. |
| popPK | Basketter_2007 | irrelevant | 0 | 0 | Reports a skin-sensitization EC3, not a toxicokinetic parameter. |
| popPK | Birnbaum_1997 | irrelevant | 0 | 0 | Resorcinol is only a phenolic ligand in an insulin study, and no numeric values for it are provided. |
| popPK | Cheng_2020 | irrelevant | 0 | 0 | The pharmacokinetic values are for compound P18, not 13-benzenediol. |
| popPK | Cho-Schultz_2009 | irrelevant | 0 | 0 | The paper reports no numeric kinetic parameter for 13-benzenediol; it only describes qualitative clearance of an inhibitor in human hepatocytes. |
| popPK | Duan_2021 | irrelevant | 0 | 0 | Resorcinol is a cocrystal coformer; the reported pharmacokinetic value is for palbociclib, not 13_benzenediol. |
| popPK | Eilstein_2020 | relevant | 8 | 0 | Resorcinol is studied for metabolism, but no numeric kinetic values are included in the evidence. |
| popPK | Kadasi_2026 | irrelevant | 0 | 0 | This review reports no toxicokinetic parameters for 13_benzenediol. |
| popPK | Kaneria_2025 | irrelevant | 0 | 0 | The paper profiles pomelo leaf compounds and reports no toxicokinetic parameters or numeric values for 13_benzenediol. |
| popPK | Karandeeva_2025 | irrelevant | 0 | 0 | 1,3-benzenediol is a synthesis reagent; the paper reports no toxicokinetic parameters for it. |
| popPK | Kaur_2021 | irrelevant | 1 | 0 | Resorcinol is a cocrystal coformer in in vitro formulation tests, not the subject of toxicokinetic parameter measurements. |
| popPK | Kaur_2021_2 | irrelevant | 0 | 0 | The kinetic parameters are for artemisinin; resorcinol appears only as a cocrystal coformer. |
| popPK | Kim_2017 | irrelevant | 0 | 0 | The numeric release values are for phenylethyl resorcinol, not 1,3-benzenediol. |
| popPK | Kim_2017_2 | irrelevant | 0 | 0 | The paper studies HS-1793, not 13_benzenediol, and reports no toxicokinetic parameters. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | Resorcinol is grafted onto pectin and tested for food preservation, with no toxicokinetic parameters reported. |
| popPK | Merker_1982 | relevant | 8 | 0 | The rat resorcinol pharmacokinetics are described, but no numeric kinetic values are present in the provided evidence. |
| popPK | Mohos_2020 | irrelevant | 1 | 0 | Resorcinol is tested only for CYP3A4 inhibition, and the referenced Table 2 values are not included. |
| popPK | Pal_2025 | irrelevant | 0 | 0 | 13-benzenediol is only part of a ruthenium-complex ligand, with no toxicokinetic parameters reported. |
| popPK | Silva_2012 | irrelevant | 0 | 0 | The paper reports sarcoidosis pathology and lung-function findings, not toxicokinetic parameters for 13_benzenediol. |
| popPK | Smith_2006 | irrelevant | 0 | 0 | The kinetic values are for CCT018159 and related inhibitors, not 13-benzenediol. |
| popPK | Sterner_2008 | irrelevant | 0 | 0 | 13-benzenediol is mentioned only as an analytical reagent, with no kinetic parameters reported. |
| popPK | Tayade_2013 | irrelevant | 0 | 0 | This plant-extract profiling reports no toxicokinetic parameters for 13_benzenediol. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The pharmacokinetic data concern compound 8d, not 13-benzenediol, and no numeric kinetic parameters for 13-benzenediol are provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B13_benzenediol%5D&amp;body=Drug%3A%2013_benzenediol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_13_benzenediol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
