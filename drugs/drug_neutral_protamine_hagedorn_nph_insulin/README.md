<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Neutral Protamine Hagedorn (NPH) insulin&quot;}]"></div>

# Neutral Protamine Hagedorn (NPH) insulin

- **generic name:** Neutral Protamine Hagedorn (NPH) insulin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18001](https://go.drugbank.com/drugs/DB18001) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="dog" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">dog</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Ravis_1986_reference](drugs/drug_neutral_protamine_hagedorn_nph_insulin/NeutralProtamineHagedornNphInsulin_Ravis1986_reference.md) | — | 1-compartment (no model) | 3 | Ravis WR et al., Pharmacokinetics of insulin following i…, Biopharmaceutics & drug dis… (1986) | [10.1002/bdd.2510070502](https://doi.org/10.1002/bdd.2510070502) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Baseline endogen…</sub><br><sub>blocking: C2_reference failed (ratio None)</sub> | [Tham_2017_reference](drugs/drug_neutral_protamine_hagedorn_nph_insulin/NeutralProtamineHagedornNphInsulin_Tham2017_reference.md) | — | 1-compartment (no model) | 6 (+2 cov.) | Tham LS et al., Modeling Pharmacokinetic Profiles of In…, Journal of clinical pharmac… (2017) | [10.1002/jcph.899](https://doi.org/10.1002/jcph.899) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Sato_2018_reference](drugs/drug_neutral_protamine_hagedorn_nph_insulin/NeutralProtamineHagedornNphInsulin_Sato2018_reference.md) | — | 1-compartment (no model) | 0 | Sato Y et al., Pharmacokinetics of insulin disappearan…, Endocrine journal (2018) | [10.1507/endocrj.EJ18-0118](https://doi.org/10.1507/endocrj.EJ18-0118) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 22:36 | 9:43 | 2/1/0 | 0/0/0 | 0/0/0 | 413,415/50,575 | einfracz / qwen3.8-27b | 5 | 2/3 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 152 matched, 114 returned
- **screened:** 6  ·  **relevant:** 4
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ravis_1986.pdf` | Ravis WR et al., Pharmacokinetics of insulin following i…, Biopharmaceutics & drug dis… (1986) | popPK | 10 | [10.1002/bdd.2510070502](https://doi.org/10.1002/bdd.2510070502) | [3535917](https://pubmed.ncbi.nlm.nih.gov/3535917) | The study provides quantitative pharmacokinetic parameters, including clearance, half-lives, and specific absorption rates for NPH insulin in canines. |
| `Chang_2025.pdf` | Chang YC et al., Comparing the Efficacy of Various Insul…, Journal of clinical pharmac… (2025) | popPK | 9 | [10.1002/jcph.70010](https://doi.org/10.1002/jcph.70010) | [39982761](https://pubmed.ncbi.nlm.nih.gov/39982761) | The study models the pharmacokinetics of NPH insulin in humans, but the evidence provided only contains specific pharmacodynamic parameters (Smax, SC50) rather than the quantitative PK disposition parameters (CL, V, ka) which are likely in the figures or supplementary material not included. |
| `Massi_1984.pdf` | Massi Benedetti M et al., Kinetics and metabolic activity of bios…, Diabetes care (1984) | popPK | 9 | [10.2337/diacare.7.2.132](https://doi.org/10.2337/diacare.7.2.132) | [6376009](https://pubmed.ncbi.nlm.nih.gov/6376009) | The study reports quantitative pharmacokinetic parameters (AUC, duration of action) for NPH insulin in humans, although specific compartmental model parameters like CL and V are not explicitly listed. |
| `Friedberg_2006.pdf` | Friedberg SJ et al., Insulin absorption: a major factor in a…, Metabolism: clinical and ex… (2006) | popPK | 8 | [10.1016/j.metabol.2005.12.004](https://doi.org/10.1016/j.metabol.2005.12.004) | [16631437](https://pubmed.ncbi.nlm.nih.gov/16631437) | The paper reports quantitative pharmacokinetic analysis of NPH insulin absorption, providing mean absorption levels (30% or less) and utilizing parameters like AUC and metabolic clearance rate. |
| `Owens_1993.pdf` | Owens DR et al., The pharmacokinetics of five pre-mixed…, Diabetes research (Edinburg… (1993) | popPK | 8 |  | [8205740](https://pubmed.ncbi.nlm.nih.gov/8205740) | Study reports PK of NPH-containing premixes but evidence lacks explicit CL/V/ka values (only AUCs described). |
| `Woodworth_1994.pdf` | Woodworth JR et al., Comparative pharmacokinetics and glucod…, Diabetes care (1994) | popPK | 8 | [10.2337/diacare.17.5.366](https://doi.org/10.2337/diacare.17.5.366) | [8062601](https://pubmed.ncbi.nlm.nih.gov/8062601) | The study reports quantitative PK parameters (Cmax, AUC, MRT) for NPH insulin mixtures, but the specific numeric values are not explicitly listed in the provided abstract text. |
| `Wong_2008.pdf` | Wong J et al., A subcutaneous insulin pharmacokinetic…, Journal of diabetes science… (2008) | popPK | 6 | [10.1177/193229680800200417](https://doi.org/10.1177/193229680800200417) | [19885242](https://pubmed.ncbi.nlm.nih.gov/19885242) | The paper describes a compartmental model for NPH insulin but the specific numeric parameter values are not listed in the provided evidence text. |
| `Lepore_2000.pdf` | Lepore M et al., Pharmacokinetics and pharmacodynamics o…, Diabetes (2000) | popPK | 5 | [10.2337/diabetes.49.12.2142](https://doi.org/10.2337/diabetes.49.12.2142) | [11118018](https://pubmed.ncbi.nlm.nih.gov/11118018) | The study reports PK/PD characteristics (onset, duration, peak time) for NPH insulin in humans, but lacks explicit compartmental parameters like clearance or volume. |
| `Lucidi_2015.pdf` | Lucidi P et al., Pharmacokinetics and Pharmacodynamics o…, Diabetes care (2015) | popPK | 5 | [10.2337/dc15-0801](https://doi.org/10.2337/dc15-0801) | [26358287](https://pubmed.ncbi.nlm.nih.gov/26358287) | The study reports PK/PD parameters (AUC, duration) for NPH insulin in humans, but specific quantitative values for CL, V, ka, or compartmental model parameters are not present in the provided text, which focuses on AUC and duration comparisons. |

<sub>queue written 2026-12-12 22:32 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abrahamson_2010 | irrelevant | 1 | 0 | This is a review article discussing pharmacological properties and patient perspectives without reporting specific quantitative pharmacokinetic parameters (CL, V, ka) for NPH insulin. |
| popPK | Andersen_2023 | irrelevant | 1 | 0 | The study reports relative PK/PD equivalence metrics (AUC, Cmax ratios) rather than absolute quantitative disposition parameters (CL, V, ka, half-life) for NPH insulin. |
| popPK | Barthelmebs_1991 | irrelevant | 0 | 0 | The study focuses on renal hemodynamics (GFR/RPF) in diabetic rats, using NPH insulin only as a co-administered agent to control hyperglycemia, and does not report PK parameters for the insulin itself. |
| popPK | Betônico_2019 | irrelevant | 0 | 0 | This is a clinical efficacy/safety study comparing glycemic control outcomes (HbA1c, hypoglycemia) rather than a pharmacokinetic study reporting quantitative disposition parameters (CL, V, t1/2) for NPH insulin. |
| popPK | Bolli_1993 | irrelevant | 0 | 0 | The text is a review of glucose control issues in Type I diabetes and does not report quantitative pharmacokinetic parameters (CL, V, ka) for NPH insulin. |
| popPK | Bolli_2002 | irrelevant | 1 | 0 | This is a review article discussing clinical strategies for diabetes management and provides no original quantitative pharmacokinetic parameter estimates (CL, V, ka) for NPH insulin. |
| popPK | Bottermann_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of biosynthetic human proinsulin, not NPH insulin, which is only mentioned as a comparator for mean transit time. |
| popPK | Campbell_2001 | irrelevant | 0 | 0 | The paper is a review of insulin glargine, using NPH insulin only as a comparator; it does not report original quantitative PK parameters for NPH insulin. |
| popPK | Castillo_1983 | irrelevant | 0 | 0 | The study compares blood glucose and plasma insulin profiles of different insulin formulations (including NPH) but does not report specific pharmacokinetic parameters (CL, V, ka) or a population PK model for NPH insulin itself, nor does it focus on NPH as the sole subject of a PK characterization. |
| popPK | Chakravarty_2004 | irrelevant | 0 | 0 | The paper is a hypothesis regarding the pathophysiology of dementias and does not involve pharmacokinetic parameters for NPH insulin. |
| popPK | Chang_1999 | irrelevant | 0 | 0 | The paper concerns cerebral blood flow measurement in normal pressure hydrocephalus patients and contains no data related to NPH insulin pharmacokinetics. |
| popPK | Chang_2025 | relevant | 9 | 2 | The study models the pharmacokinetics of NPH insulin in humans, but the evidence provided only contains specific pharmacodynamic parameters (Smax, SC50) rather than the quantitative PK disposition parameters (CL, V, ka) which are likely in the figures or supplementary material not included. |
| popPK | Chatterjee_2006 | irrelevant | 0 | 0 | The paper is a narrative review focusing on insulin glargine, using NPH only as a qualitative comparator without reporting any quantitative pharmacokinetic parameters. |
| popPK | Chen_2006 | irrelevant | 2 | 0 | The study focuses on biphasic insulin aspart 30 with NPH only as an adjunct, and no quantitative PK parameters for NPH insulin are provided in the evidence. |
| popPK | Danne_2003 | irrelevant | 2 | 0 | The paper's primary subject is insulin detemir, with NPH insulin serving only as a comparator, and specific quantitative NPH parameters (clearance, volume) are not reported in the evidence. |
| popPK | Davidson_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of U-500 regular insulin, not neutral_protamine_hagedorn_nph_insulin (NPH). |
| popPK | Davis_1991 | irrelevant | 4 | 0 | The study compares NPH insulin as a component of mixtures and reports insulin concentrations (mU/l) and glucose infusion rates, but does not report specific compartmental pharmacokinetic parameters (CL, V, ka, t1/2 with volume) for NPH insulin alone. |
| popPK | Evan_1984 | irrelevant | 0 | 0 | This study focuses on the ultrastructural effects of alloxan on the kidney and does not report any pharmacokinetic parameters for NPH insulin. |
| popPK | Fang_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dexamethasone in an ocular model, not neutral_protamine_hagedorn_nph_insulin. |
| popPK | Franz_2009 | irrelevant | 0 | 0 | The study investigates the immunological role of apoproteins in macrophages and does not report pharmacokinetic parameters for neutral_protamine_hagedorn_nph_insulin. |
| popPK | Friedberg_2006 | relevant | 8 | 4 | The paper reports quantitative pharmacokinetic analysis of NPH insulin absorption, providing mean absorption levels (30% or less) and utilizing parameters like AUC and metabolic clearance rate. |
| popPK | Fu_2024 | irrelevant | 0 | 0 | The paper investigates lymphatic drainage of herniated nucleus pulposus (NPH), not the pharmacokinetics of NPH insulin. |
| popPK | Gianchandani_2017 | irrelevant | 0 | 0 | The paper is a clinical review on hypoglycemia management in ESRD and does not report quantitative population pharmacokinetic parameters (CL, V, ka, etc.) for NPH insulin. |
| popPK | Glauber_1987 | irrelevant | 1 | 0 | The study focuses on proinsulin and uses NPH insulin only as a comparator, without reporting specific population pharmacokinetic parameters (CL, V, ka) for NPH insulin. |
| popPK | Goldman-Levine_2005 | irrelevant | 0 | 0 | The paper is a review of insulin detemir, and NPH insulin is only mentioned as a comparator agent without original PK parameter values. |
| popPK | Guillotin_2022 | irrelevant | 0 | 0 | The paper investigates neurobiomechanics and frailty in patients with Normal Pressure Hydrocephalus (NPH), not the pharmacokinetics of the drug NPH insulin (neutral protamine hagedorn insulin). |
| popPK | Hallé_1986 | irrelevant | 4 | 0 | The study reports qualitative trends in free-insulin and glucose profiles comparing delivery devices but does not provide quantitative PK parameter estimates (CL, V, ka) or compartmental model results in the evidence. |
| popPK | Hamishehkar_2010 | irrelevant | 2 | 1 | NPH insulin is used only as a comparator to the PLGA microcapsule insulin formulation, and no specific quantitative PK parameters (CL, V, t1/2) for NPH itself are reported in the provided evidence. |
| popPK | Heine_1987 | irrelevant | 2 | 0 | The study focuses on in-vivo time-action profiles and miscibility of NPH insulin rather than reporting quantitative compartmental PK parameters (CL, V, Q, ka). |
| popPK | Heise_2017 | irrelevant | 0 | 0 | The paper is a narrative review discussing the mechanisms of insulin protraction and clinical outcomes, without reporting original quantitative pharmacokinetic parameters or compartmental model values for NPH insulin. |
| popPK | Hemmingsen_2021 | irrelevant | 0 | 0 | This is a systematic review of clinical outcomes (HbA1c, hypoglycemia, mortality) comparing insulin types, and it does not report quantitative pharmacokinetic parameters (CL, Vd, ka) for NPH insulin. |
| popPK | Home_1999 | irrelevant | 0 | 0 | This paper is a review of Insulin Glargine, comparing it to NPH insulin qualitatively without reporting any quantitative pharmacokinetic parameters for NPH. |
| popPK | Home_2012 | irrelevant | 0 | 0 | The paper is a review focusing on rapid-acting insulin analogues, mentioning NPH insulin only as a comparator in clinical trials without reporting specific quantitative PK parameters for it. |
| popPK | Hompesch_2006 | irrelevant | 4 | 0 | The study reports pharmacodynamic data (glucose infusion rates) for NPH insulin and mentions "comparable results... for pharmacokinetics" but provides no specific quantitative PK parameters (CL, V, ka, t1/2) in the evidence. |
| popPK | Ihm_1992 | irrelevant | 0 | 0 | The study measures renal procollagen mRNA levels in rats and uses NPH insulin as a therapeutic intervention, but does not report any pharmacokinetic parameters (CL, V, etc.) for the insulin itself. |
| popPK | Jones_2006 | irrelevant | 0 | 0 | The paper is a review of insulin detemir where NPH insulin is only a comparator, and no quantitative PK parameters for NPH insulin are reported. |
| popPK | Jovanovic-Peterson_1993 | irrelevant | 1 | 0 | The study evaluates glycemic response and antibody formation rather than reporting quantitative population pharmacokinetic parameters (CL, V, ka). |
| popPK | Kabakov_2022 | irrelevant | 2 | 0 | The paper is a clinical review of glycemic control and dosing adjustments that mentions NPH as a comparator but does not report quantitative pharmacokinetic parameters (CL, V, t1/2, ka). |
| popPK | Kawamori_1977 | irrelevant | 0 | 0 | The study focuses on the mechanism of exercise-induced hypoglycemia in depancreatized dogs using protamine zinc insulin and does not report quantitative pharmacokinetic parameters for NPH insulin. |
| popPK | Kawamura_2026 | irrelevant | 0 | 0 | The paper describes a genetic mouse model of hydrocephalus and does not report any pharmacokinetic parameters for neutral_protamine_hagedorn_nph_insulin. |
| popPK | Kitami_1986 | irrelevant | 0 | 0 | The paper discusses the efficacy of shunt surgery for normal pressure hydrocephalus in humans and contains no pharmacokinetic data for neutral_protamine_hagedorn_nph_insulin. |
| popPK | Krug_2001 | irrelevant | 0 | 0 | no_text gate: only 111 chars of text extracted (&lt; 400) |
| popPK | Kuruvithadam_2021 | irrelevant | 0 | 0 | The paper investigates gait patterns in normal pressure hydrocephalus and does not contain pharmacokinetic data for NPH insulin. |
| popPK | Lalej-Bennis_2001 | irrelevant | 1 | 0 | The study focuses on the metabolic efficacy and local tolerance of intranasal insulin, with NPH insulin serving only as a comparator arm; no specific quantitative PK parameters (CL, V, etc.) for NPH insulin are reported. |
| popPK | Landgraf_2000 | irrelevant | 0 | 0 | The paper is a review of meglitinide analogues and only mentions NPH insulin as a co-administered drug, providing no pharmacokinetic data for NPH insulin. |
| popPK | Leckey_2026 | irrelevant | 0 | 0 | The study focuses on CSF protein clearance in normal pressure hydrocephalus using stable isotope kinetics and does not involve neutral_protamine_hagedorn_nph_insulin. |
| popPK | Lepore_2000 | relevant | 5 | 4 | The study reports PK/PD characteristics (onset, duration, peak time) for NPH insulin in humans, but lacks explicit compartmental parameters like clearance or volume. |
| popPK | Lipponen_2026 | irrelevant | 0 | 0 | The paper focuses on the genetic basis of idiopathic normal pressure hydrocephalus and CSF clearance of neurodegenerative biomarkers (Aβ, Tau), with no mention of neutral_protamine_hagedorn_nph_insulin pharmacokinetics. |
| popPK | Litwak_2017 | irrelevant | 0 | 0 | The paper is a narrative review of insulin therapy in special conditions and does not report original quantitative pharmacokinetic parameters (CL, V, etc.) for NPH insulin. |
| popPK | Lucidi_2011 | irrelevant | 3 | 0 | The study focuses on pharmacodynamic endpoints (glucose infusion rate) and reports no quantitative pharmacokinetic parameters (CL, V, ka) for NPH insulin. |
| popPK | Lucidi_2015 | relevant | 5 | 0 | The study reports PK/PD parameters (AUC, duration) for NPH insulin in humans, but specific quantitative values for CL, V, ka, or compartmental model parameters are not present in the provided text, which focuses on AUC and duration comparisons. |
| popPK | Luzio_2003 | irrelevant | 2 | 0 | The study reports comparative glucose/insulin profiles for NPH insulin but does not provide quantitative pharmacokinetic parameters (e.g., CL, V, ka) for the drug. |
| popPK | Malkani_2019 | irrelevant | 0 | 0 | This is a clinical review discussing cost and efficacy, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Mani_2024 | irrelevant | 0 | 0 | The paper is a narrative review of the pathophysiology of normal pressure hydrocephalus and contains no pharmacokinetic data for NPH insulin. |
| popPK | Massi_1984 | relevant | 9 | 4 | The study reports quantitative pharmacokinetic parameters (AUC, duration of action) for NPH insulin in humans, although specific compartmental model parameters like CL and V are not explicitly listed. |
| popPK | McAulay_2003 | irrelevant | 0 | 0 | This is a review article discussing general limitations of insulin therapy without reporting specific quantitative pharmacokinetic parameters for NPH insulin. |
| popPK | Misawa_1989 | irrelevant | 4 | 0 | The study focuses on human insulin (HI) as the primary subject, with NPH-insulin used only as a comparator for mixed preparations, and no specific numeric PK parameter values for NPH are provided in the evidence. |
| popPK | Nissim_1986 | irrelevant | 0 | 0 | The study investigates amino acid metabolism in rabbits using protamine zinc insulin, not NPH insulin, and does not report pharmacokinetic parameters for the drug itself. |
| popPK | Odegard_2005 | irrelevant | 0 | 0 | The paper is a review of inhaled insulin (Exubera/regular insulin), not a pharmacokinetic study of NPH insulin. |
| popPK | Owens_2000 | irrelevant | 3 | 1 | The paper's primary focus is insulin glargine, with NPH insulin serving only as a comparator for which only absorption time metrics (T75%) are reported, lacking standard quantitative disposition parameters like CL or V. |
| popPK | Owens_2008 | irrelevant | 2 | 0 | This is a review article focusing on new insulin analogs (glargine/detemir) with NPH insulin only serving as a comparator, and it does not report original quantitative PK parameter values (CL, V, etc.) for NPH insulin in the provided text. |
| popPK | Perriello_1988 | irrelevant | 4 | 2 | The study measures plasma concentration and pharmacodynamics (euglycemic clamp) but does not report compartmental PK parameters (CL, V, Q) for NPH, which was only a comparator arm to the primary Lente insulin investigation. |
| popPK | Petersen_1990 | irrelevant | 1 | 0 | The paper describes a software system for dosing optimization and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for NPH insulin. |
| popPK | Pollock_1991 | irrelevant | 0 | 0 | The study evaluates the interaction between cyclosporine A and oral hypoglycemic agents (tolbutamide, glyburide) in rats, and while it mentions NPH insulin as a comparator that was not affected, it does not report quantitative pharmacokinetic parameters for NPH insulin. |
| popPK | Procopio_2026 | irrelevant | 0 | 0 | The paper is a systematic review of CSF biomarkers for neurodegenerative disorders and does not contain pharmacokinetic data for NPH insulin. |
| popPK | Pugliese_1994 | irrelevant | 0 | 0 | This is a pharmacodynamic/mechanistic study assessing the effect of NPH insulin on vascular function in diabetic rats, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for insulin. |
| popPK | Raman_1990 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of glucose in rats, using insulin and other agents only as modifiers of glucose disposition, rather than modeling the pharmacokinetics of NPH insulin itself. |
| popPK | Rhoads_2011 | irrelevant | 0 | 0 | The paper is a retrospective comparative effectiveness study focusing on glycaemic control and healthcare expenditures, containing no pharmacokinetic data or parameters for NPH insulin. |
| popPK | Rolla_2008 | irrelevant | 0 | 0 | The paper is a review article discussing insulin analogues and NPH insulin, containing no original quantitative pharmacokinetic parameter values for NPH insulin. |
| popPK | Rossetti_2008 | irrelevant | 0 | 0 | The paper is a review comparing the clinical efficacy and qualitative pharmacodynamics of insulin analogues to NPH, but it does not report quantitative pharmacokinetic parameters (such as CL, V, or t1/2) for NPH insulin. |
| popPK | Sanker_2026 | irrelevant | 0 | 0 | The paper is a narrative review on the pathophysiology and management of chronic hydrocephalus (NPH) and does not involve the drug neutral protamine hagedorn insulin. |
| popPK | Sano_1998 | irrelevant | 0 | 0 | The study measures oxidative stress markers using ESR in rats, and NPH insulin is used only as a therapeutic agent to control diabetes, not as the subject of pharmacokinetic analysis. |
| popPK | Seigler_1992 | irrelevant | 2 | 0 | The study compares glycemic control and glucose metabolic clearance (clearance of glucose, not insulin) for NPH insulin administration timing, but does not report pharmacokinetic parameters for insulin itself (e.g., insulin clearance, volume of distribution). |
| popPK | Selam_1997 | irrelevant | 0 | 0 | The paper focuses on the rapid-acting insulin analog Lispro and does not report quantitative pharmacokinetic parameters for NPH insulin. |
| popPK | Shibutani_2000 | irrelevant | 2 | 0 | This is a case report describing a clinical event (suicidal overdose) and mentions a general hypothesis about PK studies, but it does not report specific quantitative pharmacokinetic parameters (CL, V, ka, etc.) for NPH insulin in this evidence snippet. |
| popPK | Shojaee-Moradie_2000 | irrelevant | 2 | 0 | The study focuses on a novel insulin analog (thyroxyl-insulin) with NPH insulin serving only as a comparator, and no quantitative PK parameters (CL, V, etc.) for NPH insulin are provided in the text. |
| popPK | Silverberg_2010 | irrelevant | 0 | 0 | The study investigates amyloid and tau pathology in hydrocephalic rats, containing no pharmacokinetic data for NPH insulin. |
| popPK | Silverberg_2015 | irrelevant | 0 | 0 | The paper investigates the pathophysiology of hydrocephalus and amyloid deposition in rats and does not report pharmacokinetic parameters for NPH insulin. |
| popPK | Smetannikova_2007 | irrelevant | 0 | 0 | The paper discusses neutral phagocytes (Nph) and influenza virus in mice, not the pharmacokinetics of NPH insulin. |
| popPK | Sonaje_2010 | irrelevant | 0 | 0 | The study focuses on aspart-insulin (a rapid-acting analogue) as the subject, and NPH insulin is only mentioned as a comparator in the conclusion without providing its specific quantitative PK parameters. |
| popPK | Stavrou_2002 | irrelevant | 0 | 0 | The paper describes clinical and molecular findings in a kidney disease cohort and does not involve neutral_protamine_hagedorn_nph_insulin or any pharmacokinetic modeling. |
| popPK | Thompson_2014 | irrelevant | 0 | 0 | The paper is a clinical review on glycemic targets and medication management in older adults, not a pharmacokinetic study, and contains no quantitative PK parameters for NPH insulin. |
| popPK | Thow_1990 | irrelevant | 4 | 2 | The study reports non-compartmental pharmacokinetic parameters (AUC, concentration) rather than quantitative compartmental parameters (CL, V, ka) required for population-PK modeling. |
| popPK | Tibaldi_2014 | irrelevant | 1 | 0 | The paper is a review article focusing on insulin analogs that mentions neutral protamine Hagedorn insulin (NPH) only as a comparator without providing original quantitative pharmacokinetic parameters (e.g., clearance, volume) for NPH. |
| popPK | Varanauskiene_2006 | irrelevant | 0 | 0 | The paper is a review of insulin therapy that mentions NPH insulin only as a comparator to newer analogs, without reporting any quantitative pharmacokinetic parameters for NPH. |
| popPK | Wang_1990 | irrelevant | 0 | 0 | The study analyzes polyol metabolism in glomeruli of diabetic rats, with NPH insulin used only as a therapeutic agent, and does not report any pharmacokinetic parameters for the drug. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper is an in-vitro structural analysis using NMR and does not report quantitative pharmacokinetic parameters for NPH insulin. |
| popPK | Whiteside_1990 | irrelevant | 0 | 0 | This is a nephrology study on renal permselectivity in diabetic dogs where NPH insulin is used only for glycemic control, not as the subject of pharmacokinetic analysis. |
| popPK | Wong_2008 | relevant | 6 | 3 | The paper describes a compartmental model for NPH insulin but the specific numeric parameter values are not listed in the provided evidence text. |
| popPK | Woodworth_1994 | relevant | 8 | 2 | The study reports quantitative PK parameters (Cmax, AUC, MRT) for NPH insulin mixtures, but the specific numeric values are not explicitly listed in the provided abstract text. |
| popPK | Wostyn_2004 | irrelevant | 0 | 0 | The paper discusses the hypothesis that intracranial pressure contributes to Alzheimer's disease and contains no pharmacokinetic data for NPH insulin. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper is a narrative review of real-world evidence regarding insulin use trends and biosimilar adoption, not a pharmacokinetic study. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bneutral_protamine_hagedorn_nph_insulin%5D&amp;body=Drug%3A%20neutral_protamine_hagedorn_nph_insulin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_neutral_protamine_hagedorn_nph_insulin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 22:33 UTC</sub>
