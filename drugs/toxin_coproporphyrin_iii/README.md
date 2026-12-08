<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Coproporphyrin III&quot;}]"></div>

# Coproporphyrin III

- **generic name:** Coproporphyrin III
- **T3DB:** [T3D4323](http://www.t3db.ca/toxins/T3D4323) · **DrugBank:** [DB04461](https://go.drugbank.com/drugs/DB04461) · **PubChem:** none
- **groups:** experimental

## About

Coproporphyrin III is a porphyrin metabolite arising from heme synthesis. Porphyrins are pigments found in both animal and plant life. Coproporphyrin III is a tetrapyrrole dead-end product from the spontaneous oxidation of the methylene bridges of coproporphynogen, arising from heme synthesis and secreted in feces and urine. …

- **Category:** Plant Toxin, Animal Toxin, Food Toxin, Natural Toxin
- **Sources and uses:** This is an endogenously produced metabolite found in the human body. It is used in metabolic reactions, catabolic reactions or waste generation.
- **Health effects:** Chronically high levels of porophyrins are associated with porphyrias such as Porphyria variegate, Acute Intermittent Porphyria and Hereditary Coproporphyria (HCP).
- **Detected in:** blood, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4323">T3DB T3D4323</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 14643-66-4 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:27609">ChEBI 27609</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| coproporphyrin_iii | metabolite | 654.72 | C36H38N4O8 | PubChem | [114935](https://pubchem.ncbi.nlm.nih.gov/compound/114935) | Zhang_2020_2 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Bezençon_2021_reference](drugs/toxin_coproporphyrin_iii/CoproporphyrinIii_Bezenon2021_reference.md) | — | 1-compartment (no model) | 0 | Bezençon J et al., Endogenous Coproporphyrin I and III are…, Journal of pharmaceutical s… (2021) | [10.1016/j.xphs.2020.10.017](https://doi.org/10.1016/j.xphs.2020.10.017) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Feng_2021_reference](drugs/toxin_coproporphyrin_iii/CoproporphyrinIii_Feng2021_reference.md) | — | 1-compartment (no model) | 0 | Feng S et al., Further Evaluation of Coproporphyrins a…, Journal of clinical pharmac… (2021) | [10.1002/jcph.1817](https://doi.org/10.1002/jcph.1817) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no kinetic quantity — no half-life, rate constant, volume or clearance (exposur…</sub> | [Zhang_2020_2_reference](drugs/toxin_coproporphyrin_iii/CoproporphyrinIii_Zhang2020v2_reference.md) | — | 1-compartment (no model) | 1 | Zhang Y et al., Detection of Weak Organic Anion-Transpo…, Drug metabolism and disposi… (2020) | [10.1124/dmd.120.000076](https://doi.org/10.1124/dmd.120.000076) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">mouse</span> | [Yamamoto_2003_1O2_emission](drugs/toxin_coproporphyrin_iii/pd_Yamamoto_2003_1O2_emission.md) | intensity of the 1O2-specific emission ← Zinc-coproporphyrin III (Zincphyrin) · direct linear effect | — | Yamamoto M et al., Production of singlet oxygen on irradia…, Biometals : an internationa… (2003) | [10.1023/a:1023472508073](https://doi.org/10.1023/a:1023472508073) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=coproporphyrin_iii).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: UROD (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 21:03 | 10:17 | 0/3/0 | 0/1/0 | 0/0/0 | 154,331/36,153 | openai / gpt-6-luna | 9 | 0/8 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 37 matched, 37 returned
- **screened:** 6  ·  **relevant:** 6
- **records:** 3  ·  extracted 0  ·  needs review 0  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_8 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bezençon_2021.pdf` | Bezençon J et al., Endogenous Coproporphyrin I and III are…, Journal of pharmaceutical s… (2021) | popPK | 10 | [10.1016/j.xphs.2020.10.017](https://doi.org/10.1016/j.xphs.2020.10.017) | [33058892](https://pubmed.ncbi.nlm.nih.gov/33058892) | CP-III biliary clearance is reported as decreased 840-fold in TR- versus WT rats. |
| `Bechtold_2024.pdf` | Bechtold BJ et al., Rifampin- and Silymarin-Mediated Pharma…, Molecular pharmaceutics (2024) | popPK | 9 | [10.1021/acs.molpharmaceut.3c01088](https://doi.org/10.1021/acs.molpharmaceut.3c01088) | [38529622](https://pubmed.ncbi.nlm.nih.gov/38529622) | Coproporphyrin-III exposure increased 1.6- and 2.1-fold in mice; these numeric values are present in the evidence. |
| `Shen_2017.pdf` | Shen H et al., Comparative Evaluation of Plasma Bile A…, Drug metabolism and disposi… (2017) | popPK | 9 | [10.1124/dmd.117.075531](https://doi.org/10.1124/dmd.117.075531) | [28576766](https://pubmed.ncbi.nlm.nih.gov/28576766) | Human coproporphyrin III pharmacokinetics are assessed, but no numeric values are provided in the evidence. |
| `Zhang_2020_2.pdf` | Zhang Y et al., Detection of Weak Organic Anion-Transpo…, Drug metabolism and disposi… (2020) | popPK | 9 | [10.1124/dmd.120.000076](https://doi.org/10.1124/dmd.120.000076) | [32723847](https://pubmed.ncbi.nlm.nih.gov/32723847) | Human coproporphyrin III AUC and renal-clearance changes are reported numerically in the evidence. |
| `Feng_2021.pdf` | Feng S et al., Further Evaluation of Coproporphyrins a…, Journal of clinical pharmac… (2021) | popPK | 8 | [10.1002/jcph.1817](https://doi.org/10.1002/jcph.1817) | [33460165](https://pubmed.ncbi.nlm.nih.gov/33460165) | Human CP-III exposure and renal-clearance changes are quantified in the provided evidence. |
| `Gu_2020.pdf` | Gu X et al., Absorption and Disposition of Coproporp…, Drug metabolism and disposi… (2020) | popPK | 8 | [10.1124/dmd.120.090670](https://doi.org/10.1124/dmd.120.090670) | [32482623](https://pubmed.ncbi.nlm.nih.gov/32482623) | Numeric CPIII AUC ratios are reported in the text for cynomolgus monkeys. |
| `Zhang_2020.pdf` | Zhang Y et al., Absence of OATP1B (Organic Anion-Transp…, The Journal of pharmacology… (2020) | popPK | 8 | [10.1124/jpet.120.000139](https://doi.org/10.1124/jpet.120.000139) | [32719071](https://pubmed.ncbi.nlm.nih.gov/32719071) | Coproporphyrin III AUCs are reported to change, but their numeric values are not present in the provided evidence. |
| `Niu_2019.pdf` | Niu C et al., Organic Anion-Transporting Polypeptide…, Drug metabolism and disposi… (2019) | pgx | 7 | [10.1124/dmd.119.088922](https://doi.org/10.1124/dmd.119.088922) | [31582395](https://www.ncbi.nlm.nih.gov/pubmed/31582395) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-06 21:00 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Bechtold_2024 | not_relevant | 0 | 0 | Coproporphyrin-III exposure changes are reported for inhibitor treatment in mouse models, not as an effect of a gene variant, genotype, or phenotype. |
| popPK | Futatsugi_2021 | irrelevant | 2 | 0 | Coproporphyrin-III is mentioned as having increased plasma concentrations, but no numeric kinetic parameter is provided in the evidence. |
| popPK | Heinig_2022 | irrelevant | 2 | 8 | Coproporphyrin III is measured as an endogenous transporter probe in a finerenone interaction study, with its Cmax ratio reported numerically. |
| popPK | Izat_2024 | irrelevant | 2 | 10 | Rat liver and bile endpoint amounts are reported, but no rate, clearance, or other kinetic parameter is estimated. |
| popPK | Krishnamohan_2007 | irrelevant | 1 | 0 | Coproporphyrin III is an arsenic-effect biomarker, not the subject of kinetic analysis, and its numeric values are not provided. |
| popPK | Liem_1976 | irrelevant | 1 | 0 | Coproporphyrin III is an administered intervention affecting hemopexin half-life, not the subject of a kinetic parameter. |
| PGx | Matsumoto_2015 | not_relevant | 0 | 0 | The study links hypoxia-induced ABCB6 expression to extracellular coproporphyrin III in vitro, but does not report a pharmacogenomic effect of a gene variant, genotype, or phenotype. |
| popPK | Medwid_2021 | relevant | 7 | 2 | The paper measures CPIII uptake in vitro, but numeric uptake results are not readable in the supplied evidence. |
| popPK | Mino_2025 | irrelevant | 1 | 8 | The study reports human plasma CP-III concentrations and correlations, but no coproporphyrin-III kinetic parameters. |
| PGx | Nakano_2018 | not_relevant | 0 | 0 | The study examines HCV core protein effects on cellular coproporphyrin III metabolism, not a gene variant/genotype/phenotype effect on a drug PK or PD parameter. |
| popPK | Negami_2024 | irrelevant | 0 | 2 | The paper reports assay metrics and plasma concentrations, but no toxicokinetic parameters for coproporphyrin-III. |
| popPK | Niu_2019 | irrelevant | 0 | 0 | no_text gate: only 162 chars of text extracted (&lt; 400) |
| PGx | Niu_2019 | not_relevant | 0 | 0 | The paper studies rifampin-mediated OATP gene induction, not a genetic effect on a pharmacokinetic or pharmacodynamic parameter of coproporphyrin III. |
| popPK | Sane_2021 | irrelevant | 1 | 0 | CPIII levels are described as unchanged, but no numeric kinetic values are provided. |
| popPK | Shen_2017 | relevant | 9 | 1 | Human coproporphyrin III pharmacokinetics are assessed, but no numeric values are provided in the evidence. |
| popPK | Wu_2004 | irrelevant | 1 | 0 | Reports dose- and time-related urinary concentrations but no toxicokinetic parameter or numeric coproporphyrin III values. |
| popPK | Zhang_2020 | relevant | 8 | 0 | Coproporphyrin III AUCs are reported to change, but their numeric values are not present in the provided evidence. |
| popPK | Zhao_2025 | irrelevant | 2 | 8 | This review repeats CP-III exposure changes from cited studies rather than reporting original kinetic data; the numeric fold changes are present. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcoproporphyrin_iii%5D&amp;body=Drug%3A%20coproporphyrin_iii%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_coproporphyrin_iii%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 21:02 UTC</sub>
