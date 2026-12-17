<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;SR12813&quot;}]"></div>

# SR12813

- **generic name:** SR12813
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04466](https://go.drugbank.com/drugs/DB04466) · **PubChem:** [CID 446313](https://pubchem.ncbi.nlm.nih.gov/compound/446313)
- **molar mass:** 504.5336 g/mol (C24H42O7P2) — DrugBank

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
| 2026-12-15 16:53 | 4:01 | 0/0/0 | 0/0/0 | 0/0/0 | 34,568/2,572 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 21 matched, 21 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Berkhout_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of SR-12813's effect on HMG-CoA reductase degradation in Hep G2 cells, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Brobst_2026 | not_relevant | 0 | 0 | The paper investigates the transcriptional effects of SR12813 on gene expression in cancer cells, not the effect of a human gene variant on the PK or PD of SR12813. |
| PGx | Chen_2007 | not_relevant | 0 | 0 | The paper studies the mechanism of drug resistance mediated by hPXR activation by SR12813, but does not report a pharmacogenomic effect (gene variant/genotype) on the PK or PD parameters of SR12813 itself. |
| PGx | Chen_2009 | not_relevant | 0 | 0 | The paper investigates the role of hPXR in drug resistance to Taxol and Tamoxifen, not the pharmacokinetics or pharmacodynamics of SR12813 itself. |
| PGx | Chen_2026 | not_relevant | 0 | 0 | The paper investigates the mechanism of PXR-mediated upregulation of AOX1 gene expression using SR12813 as a tool compound, but does not report pharmacogenomic effects on the PK or PD parameters of SR12813 itself. |
| popPK | Creusot_2020 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on PXR activation where SR12813 is used only as a reference agonist, not as the subject of pharmacokinetic analysis. |
| popPK | Duniec-Dmuchowski_2007 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on CYP regulation where SR-12813 is used only as a reference ligand for PXR potency, with no pharmacokinetic parameters reported. |
| PGx | Duniec-Dmuchowski_2007 | not_relevant | 0 | 0 | The paper discusses SR-12813 only as a reference ligand for PXR potency in a transactivation assay and does not report any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Ekins_2002 | irrelevant | 0 | 0 | The paper describes a pharmacophore model for PXR ligands and mentions SR12813 only as a structural example of a ligand, without reporting any pharmacokinetic parameters. |
| PGx | Hong_2024 | not_relevant | 0 | 0 | The paper investigates the transcriptional regulation of NAT2 by nuclear receptors using SR-12813 as a tool compound, rather than reporting a pharmacogenomic effect on the PK/PD of SR-12813 itself. |
| PGx | Lau_2012 | not_relevant | 0 | 0 | The paper investigates the receptor binding and activation properties of ginkgolides compared to SR12813, but does not report any pharmacogenomic effects (gene variants) on the PK or PD of SR12813. |
| popPK | Newman_2017 | irrelevant | 0 | 0 | The study focuses on the effect of lithium chloride on P-glycoprotein expression, using SR12813 only as a positive control/up-regulator, and does not report pharmacokinetic parameters for SR12813. |
| PGx | Pinne_2016 | not_relevant | 0 | 0 | The paper reports in vitro receptor activation assays for SR12813 but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Sugawara_2026 | not_relevant | 0 | 0 | The paper investigates the molecular mechanism of PXR coactivator recruitment using a mutant receptor and does not report pharmacogenomic effects on PK/PD parameters in humans. |
| PGx | Wang_2008 | not_relevant | 0 | 0 | The paper investigates the pharmacological antagonism of PXR by coumestrol, not the effect of a genetic variant on the PK/PD of SR12813. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsr12813%5D&amp;body=Drug%3A%20sr12813%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sr12813%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
