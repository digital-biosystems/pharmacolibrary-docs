<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Acetylene&quot;}]"></div>

# Acetylene

- **generic name:** Acetylene
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15906](https://go.drugbank.com/drugs/DB15906) · **PubChem:** none
- **molar mass:** 26.038 g/mol (C2H2) — DrugBank
- **groups:** approved, withdrawn

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Acetylene">Wikipedia</a></small></p>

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
| 2026-12-11 23:24 | 4:39 | 0/0/0 | 0/0/0 | 0/0/0 | 159,990/7,607 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 77 matched, 57 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Metsälä_2010.pdf` | Metsälä M et al., Acetylene in breath: background levels…, Journal of breath research (2010) | popPK | 9 | [10.1088/1752-7155/4/4/046003](https://doi.org/10.1088/1752-7155/4/4/046003) | [21383486](https://pubmed.ncbi.nlm.nih.gov/21383486) | The study describes the methodology and qualitative findings (three exponential time constants) of acetylene elimination kinetics in humans but does not provide specific numeric values for clearance, volume, or rate constants in the evidence. |

<sub>queue written 2026-12-11 23:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_2022 | irrelevant | 0 | 0 | The paper describes the structure-activity relationship of NS5A inhibitors for Hepatitis C Virus, not the pharmacokinetics of the drug acetylene. |
| popPK | Bokoch_1981 | irrelevant | 0 | 0 | The study is about lipoxygenase metabolites of arachidonic acid and leukocyte degranulation; acetylene is not the subject drug (only an acetylene analogue of arachidonic acid is mentioned as a comparator), and no PK parameters for acetylene are reported. |
| popPK | Boyle_1980 | irrelevant | 0 | 0 | The paper investigates acetylene-reducing activity in plants (nitrogenase activity), not the pharmacokinetics of acetylene as a drug. |
| popPK | COMAR_1951 | irrelevant | 0 | 0 | no_text gate: only 80 chars of text extracted (&lt; 400) |
| popPK | Cabrera_1991 | irrelevant | 0 | 0 | The study uses acetylene as a diagnostic gas to estimate cardiac output via a rebreathing technique, rather than measuring acetylene's own pharmacokinetic disposition parameters. |
| popPK | Carballeira_2009 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis of a fatty acid and its antiprotozoal activity, where acetylene derivatives are only used as chemical reagents, not as the subject of pharmacokinetic investigation. |
| popPK | Carballeira_2011 | irrelevant | 0 | 0 | The paper reports the synthesis and biological activity of a marine fatty acid, where acetylene (specifically trimethylsilylacetylene) is used only as a chemical reagent, not as a subject drug. |
| popPK | Coe_2004 | irrelevant | 0 | 0 | The paper is a study on the synthesis and nonlinear optical properties of ruthenium complexes, and contains no pharmacokinetic data for the gas acetylene. |
| popPK | Devigny_2011 | irrelevant | 0 | 0 | The study focuses on biomimetic screening of GPCRs using acetylene as a chemical tag/functional group in a conjugation reaction, not on the pharmacokinetics of acetylene as a drug. |
| popPK | Duan_2007 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro cytotoxicity of 3-aroyl indazoles, not the pharmacokinetics of the drug acetylene. |
| popPK | Encide_2025 | irrelevant | 0 | 0 | The paper studies the antileishmanial activity and structural modification of acetylenic acetogenins (plant compounds), not the pharmacokinetics of the gas acetylene. |
| popPK | Goyer_1968 | irrelevant | 0 | 0 | no_text gate: only 87 chars of text extracted (&lt; 400) |
| popPK | Grønlund_1989 | irrelevant | 3 | 2 | Acetylene is used as an inert gas probe to measure blood flow distribution in muscle, not as a subject drug for PK parameter estimation (CL, V, etc.). |
| popPK | Hermawan_2011 | irrelevant | 0 | 0 | The paper describes the isolation and structure elucidation of a natural product (an acetylenic alkaloid) from a sponge, not the pharmacokinetics of the gas acetylene. |
| popPK | Ho_1995 | irrelevant | 0 | 0 | The paper describes the synthesis and anti-HIV activity of TlBO derivatives, where "acetylene" is merely a chemical substituent (8-acetylene) on the aromatic ring, not the drug being studied for pharmacokinetics. |
| popPK | Jalily_2012 | irrelevant | 0 | 0 | The paper describes in vitro antitumour activity and synthesis of cyanocombretastatins, containing no pharmacokinetic parameters for acetylene. |
| popPK | Kalebic_2025 | irrelevant | 0 | 0 | The paper is a structure-activity relationship (SAR) study of kinase inhibitors where the "acetylenic" group is a chemical moiety, not the drug acetylene being studied for pharmacokinetics. |
| popPK | Kallay_1985 | irrelevant | 0 | 0 | Acetylene is used as an inert tracer gas to measure pulmonary tissue volume and capillary blood flow, not to determine its own pharmacokinetic parameters. |
| popPK | Khachatryan_2026 | irrelevant | 0 | 0 | The paper describes the chemical synthesis of amino acid analogs and uses "acetylene" to refer to a chemical group (propargyl/ethynyl) within a molecule, not the pharmacokinetic study of the gas acetylene. |
| popPK | Kitade_2006 | irrelevant | 0 | 0 | The paper reports on the synthesis of a chemical library where acetylene is used as a functional group (alkyne), not as a drug subject to pharmacokinetic analysis. |
| popPK | LaPorte_2023 | irrelevant | 0 | 0 | The paper focuses on the optimization of p97 inhibitors for cancer treatment and does not report pharmacokinetic parameters for acetylene. |
| popPK | Liu_1996 | irrelevant | 0 | 0 | The paper describes the pharmacological synthesis and receptor binding properties of imidazobenzodiazepines, not the pharmacokinetics of acetylene. |
| popPK | Luijendijk_1981 | irrelevant | 1 | 0 | The paper uses acetylene solely as a tracer gas to evaluate lung perfusion methodology, rather than reporting pharmacokinetic disposition parameters (CL, V, etc.) for acetylene itself. |
| popPK | MacIntyre_1986 | relevant | 4 | 0 | Study uses acetylene as a soluble gas tracer to measure pulmonary blood flow and diffusing capacity in dogs, but reports no standard PK parameters (CL, V) or numeric acetylene uptake values in the provided text. |
| popPK | Malysheva_2012 | irrelevant | 0 | 0 | The paper describes the synthesis of chemical compounds using an acetylene-substituted derivative as a reagent, not a pharmacokinetic study of acetylene gas. |
| popPK | Martonen_1982 | irrelevant | 0 | 0 | The paper discusses a theoretical model for gas absorption where acetylene is used solely as a marker gas to measure lung volume, not as a drug for which pharmacokinetic parameters (CL, V, etc.) are being determined. |
| popPK | Meneni_2007 | irrelevant | 0 | 0 | The paper reports in vitro cytotoxicity (IC50) of 5-alkynyl-2'-deoxyuridines, not pharmacokinetic parameters of acetylene gas. |
| popPK | Mernyák_2015 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antiproliferative activity of novel triazole compounds, with "acetylene" appearing only as a chemical reactant (phenylacetylenes) rather than as a drug for pharmacokinetic study. |
| popPK | Metsälä_2010 | irrelevant | 9 | 0 | The study describes the methodology and qualitative findings (three exponential time constants) of acetylene elimination kinetics in humans but does not provide specific numeric values for clearance, volume, or rate constants in the evidence. |
| PGx | Modarai_2010 | not_relevant | 0 | 0 | The paper focuses on the metabolomic profiling of Echinacea and its interaction with CYP3A4, not on acetylene or pharmacogenomic effects on acetylene PK/PD. |
| popPK | Olanipekun_2023 | irrelevant | 0 | 0 | The paper describes the synthesis of phenyl acetylene analogues as enzyme inhibitors, not the pharmacokinetics of the drug acetylene. |
| popPK | Roufosse_2026 | irrelevant | 0 | 0 | The paper studies ruthenium complexes and their cytotoxic activity, not the pharmacokinetics of acetylene. |
| popPK | Sen_1989 | irrelevant | 0 | 0 | The study evaluates squalene analogues as enzyme inhibitors (in vitro mechanistic study) and does not report pharmacokinetic parameters for acetylene. |
| PGx | Sun_2021 | not_relevant | 0 | 0 | The paper describes the metabolic inactivation of CYP3A4 by the drug icotinib, not a pharmacogenomic effect of acetylene on PK/PD. |
| popPK | Tanaka_2025 | irrelevant | 0 | 0 | The study focuses on the discovery of a TREK inhibitor (ONO-TR-772) where an acetylene linker is a structural feature of the molecule, not the subject drug being studied for pharmacokinetics. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The paper describes the synthesis of vitamin D3 receptor ligands containing an acetylene bond (structural motif), not the pharmacokinetics of the drug acetylene. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper describes the synthesis and biological activity of diaryl acetylene derivatives as HIF-1 inhibitors, not the pharmacokinetics of the gas acetylene. |
| popPK | Wnuk_2000 | irrelevant | 0 | 0 | The paper describes the synthesis and enzymatic inhibition properties of acetylene analogues of adenosine, not the pharmacokinetics of acetylene gas. |
| popPK | Wnuk_2004 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro enzymatic/antiviral activity of nucleoside analogues containing acetylene groups, not the pharmacokinetics of the gas acetylene. |
| popPK | Wright_2000 | irrelevant | 0 | 0 | The paper is about NMDA receptor antagonists for Parkinson's disease in rats, where "acetylene" refers to a chemical structural moiety, not the drug subject, and no pharmacokinetic parameters are reported. |
| popPK | Yan_2021 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antiviral activity of nucleoside analogs (2'-acetylene-7-deaza-adenosine) as drugs, not the pharmacokinetics of the gas acetylene itself. |
| popPK | Yates_1999 | irrelevant | 0 | 0 | The paper focuses on histamine H3 receptor ligands (where "acetylene" refers to a functional group in the chemical structure, not the drug acetylene) and reports in vitro binding affinities and in vivo pharmacological effects, not pharmacokinetic disposition parameters. |
| popPK | Yum_2025 | irrelevant | 0 | 0 | The paper describes the synthesis and biological evaluation of Haspin inhibitors (specifically 4'-thionucleosides) where "acetylene" refers to a chemical structural moiety, not the gas used as a pharmacokinetic subject drug. |
| popPK | Zhou_2005 | irrelevant | 0 | 0 | The paper is a review on mechanism-based CYP3A4 inhibition and mentions acetylene only as a chemical structural moiety found in some drugs, not as a pharmacokinetic subject. |
| PGx | Zhou_2005 | not_relevant | 0 | 0 | The paper discusses CYP3A4 inhibition by various drugs and chemical structures, but does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of acetylene. |
| popPK | Zieba_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and biological activity of synthetic quinoline-5-sulfonamide compounds, not the pharmacokinetics of the gas acetylene. |
| popPK | de_2015 | irrelevant | 0 | 0 | The paper discusses "acetylene" as a chemical functional group in fatty acid derivatives for antiparasitic activity, not the pharmacokinetics of the drug acetylene. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bacetylene%5D&amp;body=Drug%3A%20acetylene%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_acetylene%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
