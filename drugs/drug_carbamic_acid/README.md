<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Carbamic Acid&quot;}]"></div>

# Carbamic Acid

- **generic name:** Carbamic Acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04261](https://go.drugbank.com/drugs/DB04261) · **PubChem:** [CID 277](https://pubchem.ncbi.nlm.nih.gov/compound/277)
- **molar mass:** 61.04 g/mol (CH3NO2) — DrugBank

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
| 2026-12-15 16:42 | 6:15 | 0/0/0 | 0/0/0 | 0/0/0 | 176,199/5,903 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 65 matched, 59 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dupuis_2002.pdf` | Dupuis DS et al., Activation of KCNQ5 channels stably exp…, European journal of pharmac… (2002) | pd | 4 | [10.1016/s0014-2999(02)01287-6](https://doi.org/10.1016/s0014-2999(02)01287-6) | [11890900](https://www.ncbi.nlm.nih.gov/pubmed/11890900) | metadata signals extractable PD data (EC50) |
| `Fowler_2008.pdf` | Fowler CJ et al., Does the hydrolysis of 2-arachidonoylgl…, Pharmacological research (2008) | pd | 4 | [10.1016/j.phrs.2008.07.002](https://doi.org/10.1016/j.phrs.2008.07.002) | [18675915](https://www.ncbi.nlm.nih.gov/pubmed/18675915) | metadata signals extractable PD data (IC50) |
| `Olander_2018.pdf` | Olander ER et al., Delineation of the functional propertie…, Biochemical pharmacology (2018) | pd | 4 | [10.1016/j.bcp.2018.02.015](https://doi.org/10.1016/j.bcp.2018.02.015) | [29454619](https://www.ncbi.nlm.nih.gov/pubmed/29454619) | metadata signals extractable PD data (EC50) |
| `Cruz-Hurtado_2019.pdf` | Cruz-Hurtado M et al., In vitro phase I metabolism of vinclozo…, Xenobiotica; the fate of fo… (2019) | pgx | 7 | [10.1080/00498254.2018.1523485](https://doi.org/10.1080/00498254.2018.1523485) | [30215542](https://www.ncbi.nlm.nih.gov/pubmed/30215542) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Healan-Greenberg_2008.pdf` | Healan-Greenberg C et al., A human immunodeficiency virus protease…, Drug metabolism and disposi… (2008) | pgx | 7 | [10.1124/dmd.107.019547](https://doi.org/10.1124/dmd.107.019547) | [18096673](https://www.ncbi.nlm.nih.gov/pubmed/18096673) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-15 16:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bibi_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of MSPC (3-methylpentyl(4-sulphamoylphenyl)carbamate), not carbamic acid. |
| popPK | Biju_2026 | irrelevant | 0 | 0 | The paper is a review on bacterial endophytic secondary metabolites and does not contain any pharmacokinetic data for carbamic acid. |
| PGx | Cruz-Hurtado_2019 | not_relevant | 0 | 0 | The paper studies the metabolism of the fungicide vinclozolin, not the drug carbamic acid, and does not report pharmacogenomic effects. |
| popPK | Dupuis_2002 | irrelevant | 0 | 0 | The paper studies the electrophysiological effects of BMS-204352 and Retigabine on KCNQ5 channels in HEK293 cells and does not report pharmacokinetic parameters for carbamic acid. |
| popPK | Feuerbach_2007 | irrelevant | 0 | 0 | The paper describes in vitro pharmacological characterization of a nicotinic receptor agonist (JN403), not the pharmacokinetics of carbamic acid. |
| PGx | Healan-Greenberg_2008 | not_relevant | 0 | 0 | The paper discusses the mechanism of action of an HIV protease inhibitor (A-792611) as a PXR inhibitor, not the pharmacokinetics or pharmacodynamics of carbamic acid itself, nor does it report pharmacogenomic effects. |
| popPK | Hoestgaard-Jensen_2010 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of a GABA(A) receptor modulator (AA29504) and does not report pharmacokinetic parameters for carbamic acid. |
| popPK | Justinova_2015 | irrelevant | 0 | 0 | The paper studies FAAH inhibitors (URB597/URB694) in the context of nicotine reward, not the pharmacokinetics of carbamic acid. |
| popPK | Kawanishi_1997 | irrelevant | 0 | 0 | The paper describes the synthesis and pharmacological activity (receptor binding and acid secretion) of a novel drug candidate, not the pharmacokinetics of carbamic acid. |
| popPK | Mejdrová_2023 | irrelevant | 0 | 0 | The paper focuses on the discovery of constitutive androstane receptor (CAR) agonists and does not report pharmacokinetic parameters for carbamic acid. |
| popPK | Nobilis_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of flubendazole, not carbamic acid, which is only mentioned as part of flubendazole's chemical name. |
| popPK | Olander_2018 | irrelevant | 0 | 0 | The paper is an in vitro electrophysiology study of a GABA receptor modulator (AA29504) and does not report pharmacokinetic parameters for carbamic acid. |
| popPK | Pariser_2008 | irrelevant | 0 | 0 | The paper studies dopamine transporter inhibitors and does not report pharmacokinetic parameters for carbamic acid. |
| popPK | Pieniaszek_1994 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of moricizine, and while a metabolite named "phenothiazine-2-carbamic acid ethyl ester sulfoxide" is mentioned, it is not the subject drug carbamic acid itself. |
| popPK | Saino_2015 | irrelevant | 0 | 0 | The paper describes the crystal structure and enzymatic activity of the beta-lactamase OXA-58, where "carbamic acid" refers to a chemical modification of a lysine residue in the enzyme, not the drug carbamic acid. |
| popPK | Shaffer_2005 | irrelevant | 0 | 0 | The study focuses on the metabolism of a GABAA receptor partial agonist, where carbamic acid is identified only as a minor metabolite (M7) of the parent drug, not as the subject drug itself. |
| popPK | Slivicki_2018 | irrelevant | 0 | 0 | The paper studies FAAH inhibitors (URB597, URB937) and morphine for pain management, not the pharmacokinetics of carbamic acid. |
| popPK | Tanumihardjo_1996 | irrelevant | 0 | 0 | The study focuses on vitamin A status and albendazole (a different drug) in children, with no pharmacokinetic data for carbamic acid. |
| popPK | Tatulian_2001 | irrelevant | 0 | 0 | The paper is an electrophysiological study of retigabine's effect on potassium channels, not a pharmacokinetic study of carbamic acid. |
| popPK | Tremaine_1989 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of sertraline, not carbamic acid, which is only mentioned as a transient intermediate in sertraline's metabolism. |
| popPK | Wickenden_2000 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study on retigabine (a carbamic acid derivative) and does not report pharmacokinetic parameters for carbamic acid. |
| popPK | Wollenberg_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of encorafenib, not carbamic acid. |
| popPK | van_2004 | irrelevant | 0 | 0 | The study is an in-vitro receptor-binding assay investigating allosteric interactions, not a pharmacokinetic study of carbamic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcarbamic_acid%5D&amp;body=Drug%3A%20carbamic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_carbamic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
