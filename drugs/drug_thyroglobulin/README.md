<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Thyroglobulin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Thyroglobulin_Gu2020_reference&quot;,&quot;label&quot;:&quot;Gu_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_thyroglobulin/Thyroglobulin_Gu2020_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Thyroglobulin

- **generic name:** Thyroglobulin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01584](https://go.drugbank.com/drugs/DB01584) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Thyroglobulin">Wikipedia</a></small></p>

## Start here

> **Gu_2020_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> review reference. [Run it in the simulator](drugs/drug_thyroglobulin/Thyroglobulin_Gu2020_reference.md?tab=Simulation) · [record](drugs/drug_thyroglobulin/Thyroglobulin_Gu2020_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Gu_2020_reference](drugs/drug_thyroglobulin/Thyroglobulin_Gu2020_reference.md) | ▶ model + simulator | 1-compartment, oral | 2 | Gu Y et al., Evaluation of SNA001, a Novel Recombina…, Frontiers in endocrinology (2020) | [10.3389/fendo.2020.615883](https://doi.org/10.3389/fendo.2020.615883) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states activity, tumor, thyroglobulin</sub> | [Barbolosi_2017_nlmixr2lib_radioiodine](drugs/drug_thyroglobulin/Thyroglobulin_Barbolosi2017_nlmixr2lib_radioiodine.md) | — | nonlinear / manual (no model) | 0 | Barbolosi D et al., Modeling therapeutic response to radioi…, Oncotarget (2017) | [10.18632/oncotarget.16637](https://doi.org/10.18632/oncotarget.16637) |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Lewis_1987_reference](drugs/drug_thyroglobulin/Thyroglobulin_Lewis1987_reference.md) | — | 1-compartment (no model) | 1 | Lewis M et al., Resistance to experimental autoimmune t…, Clinical immunology and imm… (1987) | [10.1016/0090-1229(87)90115-2](https://doi.org/10.1016/0090-1229(87)90115-2) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 03:40 | 27:50 | 3/0/0 | 0/0/0 | 0/0/0 | 1,312,373/140,599 | einfracz / qwen3.8-27b | 26 | 26/0 | 26/0 | 0 |

## Coverage

- **PubMed hits:** 239 matched, 167 returned
- **screened:** 32  ·  **relevant:** 6
- **records:** 3  ·  extracted 1  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Izumi_1986.pdf` | Izumi M et al., Kinetic study of immunoreactive human t…, The Journal of clinical end… (1986) | popPK | 10 | [10.1210/jcem-62-2-410](https://doi.org/10.1210/jcem-62-2-410) | [3753608](https://pubmed.ncbi.nlm.nih.gov/3753608) | The paper reports quantitative single-compartment PK parameters (half-life, volume, MCR) for thyroglobulin in humans with values explicitly listed in the text. |
| `Giovanella_2010.pdf` | Giovanella L et al., Postsurgery serum thyroglobulin disappe…, Head & neck (2010) | popPK | 9 | [10.1002/hed.21214](https://doi.org/10.1002/hed.21214) | [19672965](https://pubmed.ncbi.nlm.nih.gov/19672965) | The study reports quantitative pharmacokinetic parameters (half-life) for thyroglobulin in humans using a 1-compartment model, with specific numeric values provided in the abstract. |
| `Hocevar_1997.pdf` | Hocevar M et al., The dynamics of serum thyroglobulin eli…, European journal of surgica… (1997) | popPK | 9 | [10.1016/s0748-7983(97)92292-7](https://doi.org/10.1016/s0748-7983(97)92292-7) | [9236892](https://pubmed.ncbi.nlm.nih.gov/9236892) | The study reports a quantitative one-compartment pharmacokinetic parameter (mean half-life of 65.2 h) for thyroglobulin in humans. |
| `Izumi_1978.pdf` | Izumi M et al., Metabolic clearance of endogenous and r…, Endocrinology (1978) | popPK | 9 | [10.1210/endo-103-1-96](https://doi.org/10.1210/endo-103-1-96) | [744090](https://pubmed.ncbi.nlm.nih.gov/744090) | The study reports quantitative metabolic clearance rates (MCR) and fractional disappearance rates for thyroglobulin in rats. |
| `Kaiserman_1995.pdf` | Kaiserman I et al., Kinetics of the pituitary-thyroid axis…, Hormone research (1995) | popPK | 8 | [10.1159/000184631](https://doi.org/10.1159/000184631) | [8582716](https://pubmed.ncbi.nlm.nih.gov/8582716) | The study reports a one-compartment kinetic model for thyroglobulin and provides a half-life range (1-5 days), but specific numeric values for clearance or volume are not explicitly listed in the provided text. |
| `Lewis_1987.pdf` | Lewis M et al., Resistance to experimental autoimmune t…, Clinical immunology and imm… (1987) | popPK | 8 | [10.1016/0090-1229(87)90115-2](https://doi.org/10.1016/0090-1229(87)90115-2) | [3113790](https://pubmed.ncbi.nlm.nih.gov/3113790) | The study reports quantitative pharmacokinetic parameters (half-lives and compartmental model description) for thyroglobulin in mice, though specific clearance or volume values are not explicitly listed. |
| `Lo_1978.pdf` | Lo Gerfo P et al., Serum clearance rates of immunologicall…, Cancer (1978) | popPK | 8 | [10.1002/1097-0142(197807)42:1&lt;164::aid-cncr2820420127&gt;3.0.co;2-p](https://doi.org/10.1002/1097-0142(197807)42:1<164::aid-cncr2820420127>3.0.co;2-p) | [667792](https://pubmed.ncbi.nlm.nih.gov/667792) | The study reports quantitative clearance rates and half-life values (14 hours, range 8-22 hours) for thyroglobulin in humans. |

<sub>queue written 2026-12-15 03:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agarwal_2026 | irrelevant | 0 | 0 | The paper investigates the phosphoproteomics and kinase activity of NEK1 in ALS, not the pharmacokinetics of thyroglobulin. |
| popPK | Agarwal_2026_2 | irrelevant | 0 | 0 | The paper investigates NEK1 kinase variants in ALS and contains no pharmacokinetic data for thyroglobulin. |
| popPK | Alevizaki_2006 | irrelevant | 0 | 0 | The study focuses on Iodine-131 dosimetry and clearance in renal failure patients, using thyroglobulin only as a diagnostic marker for treatment efficacy, not as the subject of pharmacokinetic modeling. |
| popPK | Allen_2015 | irrelevant | 0 | 0 | The paper is a case report on levothyroxine overdose where thyroglobulin is used only as a diagnostic marker to distinguish exogenous from endogenous thyrotoxicosis, not as the subject of pharmacokinetic analysis. |
| popPK | Almeida_2026 | irrelevant | 0 | 0 | The paper investigates the binding of PFAS to transthyretin (TTR) and thyroid hormone displacement, not the pharmacokinetics of thyroglobulin. |
| popPK | Ambrosetti_2009 | irrelevant | 0 | 0 | The paper is a review of radioiodine ablation in thyroid cancer and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for thyroglobulin. |
| popPK | Andry_2009 | irrelevant | 0 | 0 | The text is a clinical review of thyroid cancer management and uses thyroglobulin only as a diagnostic biomarker for follow-up, without reporting any pharmacokinetic parameters. |
| popPK | Bahçecioğlu_2022 | irrelevant | 0 | 0 | The study uses thyroglobulin as a diagnostic biomarker for cancer localization, not as a subject drug for pharmacokinetic modeling. |
| popPK | Baig_2026 | irrelevant | 0 | 0 | The paper is a systematic review of thyroid hormone (T4/T3) and TSH levels in rodents exposed to endocrine disruptors, not a pharmacokinetic study of thyroglobulin. |
| popPK | Barbolosi_2017 | irrelevant | 2 | 2 | The study models thyroglobulin as a tumor biomarker/surrogate for radioiodine therapy response, not as a drug subject to pharmacokinetic disposition analysis (no CL, V, or ka for Tg as a drug). |
| popPK | Barera_2001 | irrelevant | 0 | 0 | The paper is a case report on macroamylasemia and celiac disease; thyroglobulin is mentioned only as a target of autoantibodies in the context of thyroiditis, not as a subject drug for pharmacokinetic analysis. |
| popPK | Begum_2025 | irrelevant | 0 | 0 | The study is an epidemiological analysis of PFAS exposure and thyroid function markers, not a pharmacokinetic study of thyroglobulin. |
| popPK | Bernet_2004 | irrelevant | 0 | 0 | The paper is a clinical case report regarding renal insufficiency and uses thyroglobulin only as a diagnostic biomarker for cancer surveillance, not as a subject for pharmacokinetic modeling. |
| popPK | Brix_1994 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of thyroid hormone release from thyroglobulin by macrophages, not a pharmacokinetic study reporting disposition parameters for thyroglobulin itself. |
| popPK | Brix_1997 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of paracrine interactions between cell lines, not a pharmacokinetic study reporting quantitative disposition parameters for thyroglobulin. |
| popPK | Brix_1998 | irrelevant | 1 | 0 | The study is a mechanistic in vitro investigation of thyroglobulin binding to macrophages, reporting binding constants (Kd) rather than pharmacokinetic disposition parameters like clearance or volume. |
| popPK | Chan_2012 | irrelevant | 0 | 0 | The study measures mRNA expression levels of the thyroglobulin gene in zebrafish, not the pharmacokinetic disposition parameters (clearance, volume, etc.) of the thyroglobulin protein. |
| popPK | Chen_2010 | irrelevant | 0 | 0 | The paper is a review of recombinant human TSH (Thyrogen) for thyroid cancer management, where thyroglobulin is used as a diagnostic biomarker rather than the subject of a pharmacokinetic study. |
| popPK | Cheng_2025 | irrelevant | 0 | 0 | The study uses thyroglobulin as a diagnostic biomarker for cancer recurrence, not as a subject drug for pharmacokinetic modeling. |
| popPK | Chopra_1976 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of iodothyronines (rT3, T3, T4), not thyroglobulin, which is only mentioned as a site of detection. |
| popPK | Czarnywojtek_2020 | irrelevant | 0 | 0 | The paper is a review of lithium's effects on the thyroid gland and does not report pharmacokinetic parameters for thyroglobulin. |
| popPK | De_1984 | irrelevant | 2 | 0 | The study reports serum thyroglobulin concentrations (levels) in neonates but does not provide quantitative pharmacokinetic parameters such as clearance, volume of distribution, or half-life derived from a PK model. |
| popPK | Do_2004 | irrelevant | 0 | 0 | The study measures serum thyroglobulin levels as a biomarker of thyroid activity in response to environmental stress and supplementation, but does not report pharmacokinetic disposition parameters (CL, V, t1/2) for thyroglobulin as a drug. |
| popPK | Doi_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor binding and mRNA expression, not a pharmacokinetic study of thyroglobulin disposition. |
| popPK | Dorsch_1975 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of DNA, and thyroglobulin is only mentioned as a comparative example of a multivalent protein antigen without providing any quantitative PK parameters for it. |
| popPK | Duntas_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of selenomethionine, not thyroglobulin, which is only mentioned as an antibody target. |
| popPK | Durski_2000 | irrelevant | 0 | 0 | The study uses thyroglobulin as a diagnostic biomarker for thyroid cancer recurrence, not as the subject drug for pharmacokinetic modeling. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment for tetrabromobisphenol A (TBBPA) and does not contain pharmacokinetic data for thyroglobulin. |
| popPK | EFSA_2024_2 | irrelevant | 0 | 0 | The paper is a risk assessment of polybrominated diphenyl ethers (PBDEs) in food and does not contain pharmacokinetic data for thyroglobulin. |
| popPK | EFSA_2025 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of bromide, not a pharmacokinetic study of thyroglobulin. |
| popPK | EFSA_2025_2 | irrelevant | 0 | 0 | The paper is a risk assessment of fluoride exposure and does not contain pharmacokinetic data for thyroglobulin. |
| popPK | Eriksen_2020 | irrelevant | 0 | 0 | The study measures thyroglobulin concentrations as a biomarker for iodine status and thyroid function, but does not report pharmacokinetic parameters (clearance, volume, half-life) for thyroglobulin as a drug. |
| popPK | Eslami_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atacicept, and thyroglobulin is only mentioned as a standard protein for column calibration, not as the subject drug. |
| popPK | Evans_2016 | irrelevant | 0 | 0 | The paper is a review of thyroglobulin as a diagnostic biomarker for thyroid cancer and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for thyroglobulin as a drug. |
| popPK | Fang_2026 | irrelevant | 0 | 0 | The study uses thyroglobulin as a diagnostic biomarker for thyroid cancer and does not report any pharmacokinetic parameters (clearance, volume, half-life, etc.). |
| popPK | Fantz_1999 | irrelevant | 0 | 0 | The paper is a clinical case conference reviewing thyroid function changes in pregnancy and does not report pharmacokinetic parameters for thyroglobulin. |
| popPK | Fetter_2015 | irrelevant | 0 | 0 | The study is a toxicological assessment of goitrogens in zebrafish embryos using a thyroglobulin promoter reporter, not a pharmacokinetic study of thyroglobulin as a drug. |
| popPK | Findlay_1993 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug 15AU81, not thyroglobulin, which is only mentioned as the carrier protein for the radioimmunoassay conjugate. |
| popPK | Fisher_2023 | irrelevant | 0 | 0 | The paper models the pharmacokinetics of thyroid hormones (T3, T4) and TSH, not thyroglobulin, which is not the subject drug. |
| popPK | Fonlupt_1997 | irrelevant | 0 | 0 | The study investigates calcium transport mechanisms in pig thyroid follicles, not the pharmacokinetics of thyroglobulin. |
| popPK | Freudenberg_2010 | irrelevant | 0 | 0 | The study focuses on radioiodine dosimetry and thyroglobulin is used only as a diagnostic biomarker, not as the subject of pharmacokinetic modeling. |
| popPK | Fujiwara_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of axitinib, and thyroglobulin is only mentioned as a biomarker for thyroid dysfunction, not as the subject drug for PK modeling. |
| popPK | Fusella_2026 | irrelevant | 2 | 2 | The study models thyroglobulin as a biomarker of tumor burden in response to radioactive iodine therapy, not as a drug subject to pharmacokinetic disposition (clearance/volume) analysis. |
| popPK | Gallowitsch_1996 | irrelevant | 0 | 0 | The study evaluates Tc-99m-tetrofosmin for imaging thyroid carcinoma, using thyroglobulin only as a diagnostic biomarker, and does not report pharmacokinetic parameters for thyroglobulin. |
| popPK | Gavin_1978 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 3,3'-diiodothyronine (3,3'-T2), not thyroglobulin, which is only mentioned as a site where 3,3'-T2 was detected. |
| popPK | Giles_2014 | irrelevant | 0 | 0 | The study is a surgical trial evaluating operative success in thyroid cancer patients, using thyroglobulin only as a diagnostic biomarker for recurrence, not as a subject for pharmacokinetic modeling. |
| popPK | Goretzki_1993 | irrelevant | 0 | 0 | The paper is a surgical oncology study regarding thyroid cancer management and does not report any pharmacokinetic parameters for thyroglobulin. |
| popPK | Grant_2015 | irrelevant | 0 | 0 | The paper is a review of surgical management and recurrence of papillary thyroid cancer, using thyroglobulin only as a diagnostic biomarker, and contains no pharmacokinetic parameters. |
| popPK | Gómez-Perales_2021 | irrelevant | 0 | 0 | no_text gate: only 59 chars of text extracted (&lt; 400) |
| popPK | Handa_2021 | irrelevant | 0 | 0 | The paper focuses on thyroid hormone (TH) kinetics and TPO inhibition, not the pharmacokinetics of thyroglobulin. |
| popPK | Hedbäck_2025 | irrelevant | 0 | 0 | The study is a clinical oncology follow-up using thyroglobulin as a diagnostic biomarker for recurrence, not a pharmacokinetic study of thyroglobulin disposition. |
| popPK | Heston_2010 | irrelevant | 0 | 0 | The paper is a review of molecular imaging techniques for thyroid cancer and does not report pharmacokinetic parameters for thyroglobulin. |
| popPK | Ikekubo_1981 | irrelevant | 0 | 0 | The study is a mechanistic comparison of biochemical properties (iodination, density, binding) of thyroglobulin in rats, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| popPK | Irawati_2016 | irrelevant | 0 | 0 | The paper is a surgical anatomy study regarding the pyramidal lobe in thyroid cancer patients and does not report any pharmacokinetic parameters for thyroglobulin. |
| popPK | Ishii_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of activated protein C (APC), and thyroglobulin is only identified as a binding site for radioactivity in the thyroid, not as the subject drug. |
| popPK | Isozaki_1985 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of triiodothyronine (T3) in the presence of an anti-T3 antibody, not thyroglobulin. |
| popPK | Jarque_2018 | irrelevant | 0 | 0 | The study is a toxicological screening of goitrogens in zebrafish using a thyroglobulin reporter gene, not a pharmacokinetic study of thyroglobulin as a drug. |
| popPK | Jehanli_1996 | irrelevant | 0 | 0 | The paper describes an immunoassay for captopril where thyroglobulin is used only as a carrier protein for antibody production, not as the subject drug for PK analysis. |
| popPK | Jiang_2024 | irrelevant | 0 | 0 | The study investigates thyroglobulin as a biomarker for iodine status in pregnancy, not as a drug subject to pharmacokinetic analysis (no clearance, volume, or half-life parameters are reported). |
| popPK | Kahaly_2020 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of the drug iscalimab, not thyroglobulin, which is only mentioned as a target for autoantibodies. |
| popPK | Kaiserman_1995 | relevant | 8 | 2 | The study reports a one-compartment kinetic model for thyroglobulin and provides a half-life range (1-5 days), but specific numeric values for clearance or volume are not explicitly listed in the provided text. |
| popPK | Kataria_2013 | irrelevant | 0 | 0 | The paper is a clinical case report on thyroid carcinoma diagnosis and treatment, not a pharmacokinetic study of thyroglobulin. |
| popPK | Kijlstra_1979 | irrelevant | 0 | 0 | The study investigates the clearance of DNP-thyroglobulin immune complexes, not the pharmacokinetics of thyroglobulin itself. |
| popPK | Konishi_2010 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug SKG-02 (recombinant human TSH), not for thyroglobulin, which is used here as a diagnostic biomarker. |
| popPK | Krausz_2001 | irrelevant | 0 | 0 | The paper discusses the use of recombinant TSH to stimulate thyroglobulin levels for diagnostic purposes in thyroid cancer, not the pharmacokinetic disposition parameters of thyroglobulin itself. |
| popPK | Latif_2015 | irrelevant | 0 | 0 | The study focuses on small molecule agonists of the TSH receptor and reports PK for the agonists (MS437/MS438), not for thyroglobulin, which is only mentioned as a gene upregulated by the treatment. |
| popPK | Latif_2020 | irrelevant | 0 | 0 | The paper describes the pharmacology of a TSH receptor agonist (MSq1) and its effects on cell signaling and proliferation, not the pharmacokinetics of thyroglobulin. |
| popPK | Latrofa_2018 | irrelevant | 2 | 0 | The study reports raw serum concentration-time data and AUC for thyroglobulin in the context of autoantibody interference, but does not provide quantitative pharmacokinetic parameters (CL, V, t1/2) or a compartmental model. |
| popPK | Lin_2022 | irrelevant | 0 | 0 | The study evaluates the efficacy of recombinant TSH for stimulating thyroglobulin levels in cancer patients, not the pharmacokinetic disposition parameters (CL, V, etc.) of thyroglobulin itself. |
| popPK | Lind_1996 | irrelevant | 0 | 0 | The study evaluates Tc-99m tetrofosmin for imaging thyroid cancer, using thyroglobulin only as a diagnostic biomarker, and does not report pharmacokinetic parameters for thyroglobulin. |
| popPK | Linehan_2001 | irrelevant | 0 | 0 | The paper is a mechanistic study identifying thyroglobulin as a ligand for the mannose receptor in vitro and in mouse tissues, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Lombardi_2012 | irrelevant | 0 | 0 | The paper is a surgical comparison study where thyroglobulin is used as a diagnostic biomarker, not as a subject for pharmacokinetic modeling. |
| popPK | Luo_2007 | irrelevant | 0 | 0 | The paper is a study on a plant lectin (TDL) where thyroglobulin is used only as a glycoprotein substrate to test binding specificity, not as a drug for pharmacokinetic analysis. |
| popPK | Majid_2024 | irrelevant | 0 | 0 | The study reports population PK parameters for lenvatinib, not thyroglobulin; thyroglobulin is mentioned only as a biomarker for which PK/PD modeling was not conducted due to high variability. |
| popPK | Malapure_2023 | irrelevant | 0 | 0 | The study is a clinical analysis of inflammatory markers in thyroid cancer patients and uses thyroglobulin only as a diagnostic tumor marker, not as a subject for pharmacokinetic modeling. |
| popPK | Mallawa_2021 | irrelevant | 0 | 0 | The paper is a review of the pathogenesis of gestational hypothyroidism and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for thyroglobulin. |
| popPK | Mariotti_1995 | irrelevant | 0 | 0 | The study is a clinical assay validation comparing immunoradiometric methods for measuring thyroglobulin concentrations in serum, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Martin_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of fipronil and transcriptomic changes in the thyroid, using thyroglobulin only as a gene expression marker, not as the subject drug for PK modeling. |
| popPK | Mast_2021 | irrelevant | 0 | 0 | The paper describes the generation and characterization of nanobodies against SARS-CoV-2 spike protein, not the pharmacokinetics of thyroglobulin. |
| popPK | Menzel_2003 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for radioiodine (131I), not thyroglobulin, which is only used as a diagnostic marker for patient grouping. |
| popPK | Miler_2014 | irrelevant | 0 | 0 | The study investigates morphological and functional changes in the pituitary-thyroid axis in rats, using thyroglobulin as a histological marker rather than measuring its pharmacokinetic parameters. |
| popPK | Miyamoto_2024 | irrelevant | 0 | 0 | The study analyzes autoantibodies (anti-thyroglobulin) in IVIg preparations, not the pharmacokinetics of thyroglobulin itself. |
| popPK | Moreno-Reyes_2025 | irrelevant | 0 | 0 | The paper is a review of iodine and thyroid physiology in pregnancy, mentioning thyroglobulin only as a clinical marker of deficiency, without reporting any pharmacokinetic parameters. |
| popPK | Motzfeldt_2025 | irrelevant | 0 | 0 | The study measures thyroglobulin as a diagnostic biomarker for thyroid function in response to beta-blockers, not as a subject drug for pharmacokinetic modeling. |
| popPK | Nasiri_2023 | irrelevant | 0 | 0 | The study uses thyroglobulin as a diagnostic biomarker for oncological completeness in thyroid cancer surgery, not as a subject drug for pharmacokinetic modeling. |
| popPK | Navid_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for interferon alpha-2b, not thyroglobulin. |
| popPK | Nordblom_1989 | irrelevant | 0 | 0 | The study reports pharmacokinetics for the drug CI-937, using thyroglobulin only as a carrier protein for the radioimmunoassay, not as the subject drug. |
| popPK | Okuno_1991 | irrelevant | 0 | 0 | The paper discusses thyroglobulin only as a target for autoantibodies (TGA) in the context of interferon therapy side effects, not as a drug subject to pharmacokinetic analysis. |
| popPK | Pacini_2006 | irrelevant | 0 | 0 | The study focuses on radioiodine ablation efficacy and radiation clearance, using thyroglobulin only as a diagnostic biomarker for ablation success, not as a subject for pharmacokinetic modeling. |
| popPK | Padma_2010 | irrelevant | 0 | 0 | The paper is a case report on FDG PET imaging findings in a thyroid cancer patient, not a pharmacokinetic study of thyroglobulin. |
| popPK | Park_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of PEGylated TSH (thyrotropin alfa), not thyroglobulin, which is only mentioned as a diagnostic marker. |
| popPK | Pekary_1983 | irrelevant | 0 | 0 | The study focuses on thyroid hormone regulation (T3/T4) and TSH pharmacokinetics in rats, using thyroglobulin only as a storage protein for hormone quantification, not as the subject drug for PK modeling. |
| popPK | Prasad_2008 | irrelevant | 0 | 0 | The paper is a clinical case report regarding a rare tumor (struma ovarii) and uses thyroglobulin only as a diagnostic surveillance marker, providing no pharmacokinetic parameters. |
| popPK | Purtell_2012 | irrelevant | 0 | 0 | The study investigates the mechanism of iodine uptake in thyroid cells using PET and does not report pharmacokinetic parameters for thyroglobulin. |
| popPK | Rajawat_2011 | irrelevant | 0 | 0 | The paper describes the construction and immunoreactivity evaluation of an antibody fragment against thyroglobulin, not the pharmacokinetics of thyroglobulin itself. |
| popPK | Reiners_1999 | irrelevant | 0 | 0 | The paper discusses the use of recombinant human TSH for imaging and mentions thyroglobulin only as a diagnostic marker, without reporting any pharmacokinetic parameters for thyroglobulin. |
| popPK | Ricci_2020 | irrelevant | 0 | 0 | The study investigates immunological markers (IgM antibodies) in thyroiditis patients and does not report pharmacokinetic parameters (CL, V, t1/2) for thyroglobulin. |
| popPK | Robbins_2000 | irrelevant | 0 | 0 | The paper is a case report on radioiodine therapy where thyroglobulin is used as a diagnostic biomarker, not as the subject of a pharmacokinetic study. |
| popPK | Robinson_1980 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of oxytocin, using thyroglobulin only as a carrier protein for antibody generation, not as the subject drug. |
| popPK | Rossotti_2023 | irrelevant | 0 | 0 | The study measures anti-thyroglobulin antibodies as a diagnostic marker for autoimmunity, not the pharmacokinetics of thyroglobulin itself. |
| popPK | Ruan_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of 125I seed implantation for thyroid cancer recurrence, using thyroglobulin as a biomarker for disease response rather than as a subject drug for pharmacokinetic modeling. |
| popPK | Schouten_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for alpha-1-antitrypsin (AAT), not thyroglobulin. |
| popPK | Simon_1979 | irrelevant | 0 | 0 | The study focuses on iodide turnover and compartmentalization in the thyroid gland, not the pharmacokinetic disposition parameters (CL, V, t1/2) of thyroglobulin itself. |
| popPK | Soldin_2004 | irrelevant | 0 | 0 | The study measures thyroglobulin concentrations as a diagnostic biomarker in pregnant women, not as a pharmacokinetic subject drug, and reports no disposition parameters. |
| popPK | Steffens_2023 | irrelevant | 0 | 0 | The study models the pharmacokinetics of carbimazole/methimazole and the pharmacodynamics of thyroxine (T4) in Graves' disease, not the pharmacokinetics of thyroglobulin. |
| popPK | Strott_2002 | irrelevant | 0 | 0 | The paper is a review of sulfonation mechanisms and does not report quantitative pharmacokinetic parameters for thyroglobulin. |
| popPK | Takeya_2007 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro analysis of glycan structures on thyroglobulin using lectin binding, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Tao_2024 | irrelevant | 0 | 0 | The study focuses on the immunological effects of puerarin on thyroiditis, using thyroglobulin only as a biomarker for inflammation, not as a subject for pharmacokinetic analysis. |
| popPK | Thompson_2004 | irrelevant | 0 | 0 | The paper is a clinical review of surgical management and adjuvant treatment for childhood papillary thyroid carcinoma, using thyroglobulin only as a diagnostic biomarker, and contains no pharmacokinetic parameters or models. |
| popPK | Vialard-Miguel_2005 | irrelevant | 0 | 0 | The study investigates the safety of radioactive blood samples and assay interference, not the pharmacokinetic disposition parameters of thyroglobulin. |
| popPK | Vigna_1994 | irrelevant | 0 | 0 | The paper is about substance P receptors and uses thyroglobulin only as a carrier protein for immunization, not as a subject drug for PK analysis. |
| popPK | Wan_2023 | irrelevant | 0 | 0 | The study is a retrospective analysis of ultrasound parameters for predicting lymph node metastasis in thyroid cancer, where thyroglobulin is used only as a diagnostic biomarker, not as a subject for pharmacokinetic modeling. |
| popPK | Wang_1992 | irrelevant | 0 | 0 | The paper describes an immunoassay for mometasone furoate, where thyroglobulin is used only as a carrier protein for antibody production, not as the subject drug for PK analysis. |
| popPK | Wang_1993 | irrelevant | 0 | 0 | The paper describes an assay for SCH 40120 where thyroglobulin is used only as a carrier protein for immunization, not as the subject drug for PK analysis. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper studies the immune function of an insulin-like growth factor binding protein in pufferfish, where "thyroglobulin" is only mentioned as a structural domain type, not as the subject drug for pharmacokinetic analysis. |
| popPK | Watabe_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of the radiopharmaceutical [211At]NaAt, not thyroglobulin, which is used only as a biomarker for efficacy. |
| popPK | Wheeler_2010 | irrelevant | 0 | 0 | The paper is a case report on cytology and pathology of a thyroid nodule, using thyroglobulin only as an immunohistochemical marker, not as a subject for pharmacokinetic analysis. |
| popPK | Wright_1978 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for estrone sulfate, using thyroglobulin only as a carrier protein for the antiserum, not as the subject drug. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The study focuses on thyroid-specific cell-free RNA (cfRNA) as a biomarker, not the pharmacokinetic disposition parameters (CL, V, etc.) of thyroglobulin. |
| popPK | Ząbczyńska_2018 | irrelevant | 0 | 0 | The paper is a review of glycosylation in thyroid physiology and does not report quantitative pharmacokinetic parameters for thyroglobulin. |
| popPK | du_1985 | irrelevant | 0 | 0 | The study measures serum concentrations of thyroglobulin as a diagnostic marker for thyroid function, not pharmacokinetic disposition parameters (CL, V, t1/2) for thyroglobulin as a drug. |
| popPK | Świerczek_2024 | irrelevant | 0 | 0 | The paper is a review of pharmacometrics in autoimmune diseases and does not report any pharmacokinetic parameters for thyroglobulin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bthyroglobulin%5D&amp;body=Drug%3A%20thyroglobulin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_thyroglobulin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 03:28 UTC</sub>
