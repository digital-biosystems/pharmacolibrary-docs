<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cobalt chloride&quot;}]"></div>

# Cobalt chloride

- **generic name:** Cobalt chloride
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14206](https://go.drugbank.com/drugs/DB14206) · **PubChem:** none
- **molar mass:** 129.839 g/mol (Cl2Co) — DrugBank
- **groups:** approved

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Cobalt%28II%29_chloride">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cobalt | metabolite | 58.933 | Co | PubChem | [104730](https://pubchem.ncbi.nlm.nih.gov/compound/104730) | Ayala-Fierro_1999, Knych_2015 |
| cobalt_chloride | metabolite | 129.839 | Cl2Co | DrugBank | — | Ayala-Fierro_1999, Knych_2015 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="horse" data-age="adult" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span> | [Knych_2015_reference](drugs/drug_cobalt_chloride/CobaltChloride_Knych2015_reference.md) | held back | 1-compartment, IV | 2 | Knych HK et al., Pharmacokinetics and selected pharmacod…, Drug testing and analysis (2015) | [10.1002/dta.1737](https://doi.org/10.1002/dta.1737) |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Ayala-Fierro_1999_reference](drugs/drug_cobalt_chloride/CobaltChloride_AyalaFierro1999_reference.md) | — | 1-compartment (no model) | 4 | Ayala-Fierro F et al., Disposition, toxicity, and intestinal a…, Journal of toxicology and e… (1999) | [10.1080/00984109909350178](https://doi.org/10.1080/00984109909350178) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Lawson_1989_tension](drugs/drug_cobalt_chloride/pd_Lawson_1989_tension.md) | tension biomarker turnover ← cobalt_chloride | — | Lawson K et al., Contractile responses to calcium chlori…, British journal of pharmaco… (1989) | [10.1111/j.1476-5381.1989.tb11778.x](https://doi.org/10.1111/j.1476-5381.1989.tb11778.x) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Plowman_1991_Embryolethality](drugs/drug_cobalt_chloride/pd_Plowman_1991_Embryolethality.md) | Embryolethality ← Cobalt chloride · categorical (graded) response model | — | Plowman MC et al., Teratogenicity of cobalt chloride in Xe…, Teratogenesis, carcinogenes… (1991) | [10.1002/tcm.1770110204](https://doi.org/10.1002/tcm.1770110204) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Plowman_1991_Malformations](drugs/drug_cobalt_chloride/pd_Plowman_1991_Malformations.md) | Malformations ← Cobalt chloride · categorical (graded) response model | — | Plowman MC et al., Teratogenicity of cobalt chloride in Xe…, Teratogenesis, carcinogenes… (1991) | [10.1002/tcm.1770110204](https://doi.org/10.1002/tcm.1770110204) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 23:47 | 8:33 | 2/0/0 | 3/0/0 | 0/0/0 | 270,452/26,532 | einfracz / qwen3.8-27b | 4 | 2/2 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 28 matched, 28 returned
- **screened:** 6  ·  **relevant:** 3
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ayala-Fierro_1999.pdf` | Ayala-Fierro F et al., Disposition, toxicity, and intestinal a…, Journal of toxicology and e… (1999) | popPK | 10 | [10.1080/00984109909350178](https://doi.org/10.1080/00984109909350178) | [10321386](https://pubmed.ncbi.nlm.nih.gov/10321386) | The paper reports quantitative pharmacokinetic parameters (half-lives of 0.9 h, 3.9 h, 22.9 h for oral; 1.3 h, 4.3 h, 19 h for IV) for cobalt chloride in rats. |
| `Knych_2015.pdf` | Knych HK et al., Pharmacokinetics and selected pharmacod…, Drug testing and analysis (2015) | popPK | 10 | [10.1002/dta.1737](https://doi.org/10.1002/dta.1737) | [25327415](https://pubmed.ncbi.nlm.nih.gov/25327415) | The study reports pharmacokinetic parameters (volume of distribution, half-life) for cobalt chloride in horses. |
| `Rosenberg_1993.pdf` | Rosenberg DW, Pharmacokinetics of cobalt chloride and…, Drug metabolism and disposi… (1993) | popPK | 8 |  | [7902247](https://pubmed.ncbi.nlm.nih.gov/7902247) | The abstract reports qualitative compartmental distribution (&gt;95% plasma) and elimination half-lives, but specific clearance or volume values are not provided. |

<sub>queue written 2026-12-11 23:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bachmann_1992 | irrelevant | 0 | 0 | Cobalt chloride is used as a pretreatment agent (inhibitor/probe) to evaluate hepatic enzyme activity of other drugs, not as the subject drug for pharmacokinetic parameter extraction. |
| popPK | Ermolli_2001 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity and metal accumulation assay, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| popPK | Finley_2013 | irrelevant | 2 | 1 | The study reports steady-state concentrations and qualitative clearance trends (slower whole blood vs serum) but does not provide quantitative PK parameters (CL, V, t1/2, ka) or a compartmental model. |
| popPK | Gassó_2000 | irrelevant | 0 | 0 | The study is a pharmacological investigation of mercury compounds on noradrenaline release in rat hippocampal slices, and cobalt chloride is only mentioned as a calcium channel blocker used as a tool compound, not as the subject drug for PK analysis. |
| popPK | Hillyer_2018 | irrelevant | 3 | 0 | The study describes compartmental analysis for cobalt chloride in horses but reports only qualitative ratio changes and does not provide specific numeric PK parameters (CL, V, t1/2) in the text. |
| popPK | Inmon_1981 | irrelevant | 0 | 0 | The study is an in vitro toxicity assessment measuring EC50 and LECT values for cobalt chloride, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Iyer_1998 | irrelevant | 0 | 0 | The paper studies radiodiagnostic markers for hypoxia (azomycin nucleosides, Tc-99m chelates) in animal models, not the pharmacokinetics of cobalt chloride. |
| popPK | Jin_2013 | irrelevant | 0 | 0 | The study investigates the radioprotective mechanism of cobalt chloride in an in-vitro cell model (HepG2) and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Lawson_1989 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of calcium antagonism in rat aortic rings, not a pharmacokinetic study reporting disposition parameters for cobalt chloride. |
| popPK | Lay_1987 | irrelevant | 0 | 0 | The study characterizes an aerosol generation system for cobalt oxide particles used in pulmonary clearance studies in calves, rather than reporting pharmacokinetic parameters (CL, V, etc.) for cobalt chloride as a systemic drug. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The study investigates the cardioprotective effects of alantolactone using cobalt chloride as a tool to induce hypoxia/injury in vitro and isoproterenol in vivo, rather than characterizing the pharmacokinetics of cobalt chloride. |
| popPK | Liubimov_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of sodium thiopental, with cobalt chloride acting only as a modulator/comparator agent, and no specific PK parameters for cobalt chloride are reported. |
| popPK | Oyekan_1998 | irrelevant | 0 | 0 | The study investigates the renal hemodynamic effects of endothelin-1 in rats, using cobalt chloride only as an inhibitor to block cytochrome P-450 activity, not as the subject of a pharmacokinetic study. |
| popPK | Pentiuk_1989 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of ortophen, using cobalt chloride only as a co-administered agent to modify those parameters. |
| popPK | Plowman_1991 | irrelevant | 0 | 0 | The study is a teratogenicity assay in Xenopus laevis that reports toxicity endpoints (LC50, EC50) rather than quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Rosenberg_1993 | relevant | 8 | 4 | The abstract reports qualitative compartmental distribution (&gt;95% plasma) and elimination half-lives, but specific clearance or volume values are not provided. |
| popPK | Tamargo_2002 | irrelevant | 0 | 0 | Cobalt chloride is used as a seizure-inducing agent (model) rather than the subject drug for pharmacokinetic analysis, and no PK parameters for cobalt are reported. |
| popPK | Wang_2013 | irrelevant | 0 | 0 | The study is an in-vitro medicinal chemistry paper using cobalt chloride as a neurotoxin to induce cell injury, not a pharmacokinetic study. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The study focuses on the chemical precipitation mechanism of Traditional Chinese Medicine compounds and uses cobalt chloride only as an in-vitro neurotoxin for cell injury modeling, not as a subject for pharmacokinetic analysis. |
| popPK | Yildiz_2009 | irrelevant | 0 | 0 | The study focuses on genotoxic effects in plant cells (Allium cepa) using cytological assays, not pharmacokinetic disposition parameters in an animal or human model. |
| popPK | Zhang_1998 | irrelevant | 0 | 0 | The study uses cobalt chloride as a CYP450 inhibitor to test a physiological hypothesis in rats, not to characterize the pharmacokinetic parameters of cobalt chloride itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcobalt_chloride%5D&amp;body=Drug%3A%20cobalt_chloride%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cobalt_chloride%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-11 23:43 UTC</sub>
